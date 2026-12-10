<?php
// Devuelve la fecha y la hora del sistema. No recibe parámetros.
date_default_timezone_set('Europe/Madrid');

$nombresDiasSemana = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
$nombresMeses = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio',
                 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

$momentoActual = time();
$nombreDiaHoy = $nombresDiasSemana[date('w', $momentoActual)];
$nombreMesHoy = $nombresMeses[date('n', $momentoActual) - 1];

$fechaEnTexto = $nombreDiaHoy . ', ' . date('j', $momentoActual) . ' de ' . $nombreMesHoy . ' de ' . date('Y', $momentoActual);
$horaEnTexto = date('H:i:s', $momentoActual);

header('Content-Type: text/html; charset=UTF-8');
?>
<span class="etiqueta">Respuesta de fecha.php</span>
<div class="dato-grande"><?= $horaEnTexto ?></div>
<p><?= ucfirst($fechaEnTexto) ?></p>
