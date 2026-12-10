<?php
// Simula un servidor lento: espera unos segundos antes de responder.
header('Content-Type: text/html; charset=UTF-8');
date_default_timezone_set('Europe/Madrid');

$segundosDeEspera = filter_input(INPUT_GET, 'segundos', FILTER_VALIDATE_INT,
    ['options' => ['min_range' => 1, 'max_range' => 8, 'default' => 3]]);

$horaInicioPeticion = date('H:i:s');
sleep($segundosDeEspera);
$horaFinPeticion = date('H:i:s');
?>
<span class="etiqueta">Respuesta de espera.php</span>
<div class="dato-grande"><?= $segundosDeEspera ?> s</div>
<p>Petición recibida a las <?= $horaInicioPeticion ?> y respondida a las <?= $horaFinPeticion ?>.</p>
