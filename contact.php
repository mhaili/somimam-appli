<?php
/* ==========================================================================
   SOMIMAM — Envoi du formulaire de consultation par e-mail
   Fonctionne sur tout hébergement PHP (cPanel, Hostinger, OVH, Genious…).
   ========================================================================== */

// ---------- CONFIGURATION (à modifier) ----------
$DESTINATAIRE = 'contact@somimam.ma';     // adresse qui reçoit les consultations
$EXPEDITEUR   = 'no-reply@somimam.ma';    // adresse du domaine du site (évite les spams)
$MAX_TOTAL    = 10 * 1024 * 1024;         // 10 Mo de pièces jointes au total
$EXTENSIONS   = ['pdf','doc','docx','xls','xlsx','jpg','jpeg','png','zip','dwg'];
// -----------------------------------------------

header('Content-Type: application/json; charset=utf-8');

function repondre($ok, $code = 200, $err = '') {
    http_response_code($code);
    echo json_encode(['ok' => $ok, 'error' => $err]);
    exit;
}
function champ($nom, $max = 500) {
    $v = isset($_POST[$nom]) ? trim((string)$_POST[$nom]) : '';
    return mb_substr(strip_tags($v), 0, $max);
}
function sans_entete($v) { return str_replace(["\r", "\n", "%0a", "%0d"], ' ', $v); }

if ($_SERVER['REQUEST_METHOD'] !== 'POST') repondre(false, 405, 'method');

// Anti-spam : champ caché rempli = robot
if (!empty($_POST['site_web'])) repondre(true);

$nom       = champ('nom', 120);
$societe   = champ('societe', 160);
$fonction  = champ('fonction', 120);
$telephone = champ('telephone', 40);
$email     = filter_var(champ('email', 160), FILTER_VALIDATE_EMAIL);
$lieu      = champ('lieu', 200);
$delai     = champ('delai', 40);
$quantites = champ('quantites', 200);
$duree     = champ('duree', 100);
$message   = champ('message', 5000);
$langue    = champ('langue', 5);
$travaux   = isset($_POST['travaux']) && is_array($_POST['travaux'])
    ? array_map(function ($t) { return mb_substr(strip_tags($t), 0, 40); }, $_POST['travaux']) : [];

if (!$nom || !$societe || !$telephone || !$email || !$lieu || !$delai || !$message || empty($_POST['consentement'])) {
    repondre(false, 422, 'fields');
}

// ---------- Pièces jointes ----------
$pieces = [];
$total  = 0;
if (!empty($_FILES['fichiers']) && is_array($_FILES['fichiers']['name'])) {
    foreach ($_FILES['fichiers']['name'] as $i => $nomFichier) {
        if ($_FILES['fichiers']['error'][$i] === UPLOAD_ERR_NO_FILE) continue;
        if ($_FILES['fichiers']['error'][$i] !== UPLOAD_ERR_OK) repondre(false, 400, 'upload');
        $ext = strtolower(pathinfo($nomFichier, PATHINFO_EXTENSION));
        if (!in_array($ext, $EXTENSIONS, true)) repondre(false, 400, 'type');
        $total += $_FILES['fichiers']['size'][$i];
        if ($total > $MAX_TOTAL) repondre(false, 413, 'size');
        $pieces[] = [
            'nom'  => preg_replace('/[^A-Za-z0-9._-]/', '_', basename($nomFichier)),
            'data' => file_get_contents($_FILES['fichiers']['tmp_name'][$i]),
        ];
    }
}

// ---------- Corps du message ----------
$lignes = [
    'NOUVELLE CONSULTATION — site somimam',
    str_repeat('-', 44),
    'Nom              : ' . $nom,
    'Société          : ' . $societe,
    'Fonction         : ' . $fonction,
    'Téléphone        : ' . $telephone,
    'E-mail           : ' . $email,
    '',
    'Nature des travaux : ' . implode(', ', $travaux),
    'Lieu du chantier   : ' . $lieu,
    'Délai souhaité     : ' . $delai,
    'Quantités          : ' . $quantites,
    'Durée              : ' . $duree,
    'Langue du site     : ' . $langue,
    '',
    'DESCRIPTION :',
    $message,
    '',
    str_repeat('-', 44),
    'Pièces jointes : ' . count($pieces),
    'Envoyé le ' . date('d/m/Y H:i') . ' — IP ' . ($_SERVER['REMOTE_ADDR'] ?? ''),
];
$texte = implode("\n", $lignes);

$sujet = '=?UTF-8?B?' . base64_encode('Consultation SOMIMAM — ' . sans_entete($societe) . ' — ' . sans_entete($lieu)) . '?=';
$frontiere = 'somimam_' . md5(uniqid('', true));

$entetes  = 'From: SOMIMAM Site <' . $EXPEDITEUR . ">\r\n";
$entetes .= 'Reply-To: ' . sans_entete($email) . "\r\n";
$entetes .= "MIME-Version: 1.0\r\n";
$entetes .= 'Content-Type: multipart/mixed; boundary="' . $frontiere . '"' . "\r\n";

$corps  = '--' . $frontiere . "\r\n";
$corps .= "Content-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n";
$corps .= chunk_split(base64_encode($texte)) . "\r\n";
foreach ($pieces as $p) {
    $corps .= '--' . $frontiere . "\r\n";
    $corps .= 'Content-Type: application/octet-stream; name="' . $p['nom'] . '"' . "\r\n";
    $corps .= "Content-Transfer-Encoding: base64\r\n";
    $corps .= 'Content-Disposition: attachment; filename="' . $p['nom'] . '"' . "\r\n\r\n";
    $corps .= chunk_split(base64_encode($p['data'])) . "\r\n";
}
$corps .= '--' . $frontiere . "--\r\n";

$envoye = @mail($DESTINATAIRE, $sujet, $corps, $entetes, '-f' . $EXPEDITEUR);
if (!$envoye) repondre(false, 500, 'mail');

repondre(true);
