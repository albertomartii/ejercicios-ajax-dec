<?php
// Recibe por GET: numero (la tabla) y hasta (cuántas filas). Devuelve la tabla en HTML.
header('Content-Type: text/html; charset=UTF-8');

$numeroTabla = filter_input(INPUT_GET, 'numero', FILTER_VALIDATE_INT);
$multiplicarHasta = filter_input(INPUT_GET, 'hasta', FILTER_VALIDATE_INT,
    ['options' => ['min_range' => 1, 'max_range' => 50]]);

if ($numeroTabla === null || $numeroTabla === false) {
    http_response_code(400);
    echo 'El parámetro "numero" falta o no es un número entero.';
    exit;
}

if ($multiplicarHasta === null || $multiplicarHasta === false) {
    http_response_code(400);
    echo 'El parámetro "hasta" tiene que ser un entero entre 1 y 50.';
    exit;
}

$sumaDeResultados = 0;
?>
<span class="etiqueta">Respuesta de tabla.php</span>
<h2>Tabla del <?= $numeroTabla ?></h2>
<table>
  <thead><tr><th>Operación</th><th>Resultado</th></tr></thead>
  <tbody>
<?php for ($multiplicador = 1; $multiplicador <= $multiplicarHasta; $multiplicador++):
    $resultadoMultiplicacion = $numeroTabla * $multiplicador;
    $sumaDeResultados += $resultadoMultiplicacion; ?>
    <tr><td><?= $numeroTabla ?> × <?= $multiplicador ?></td><td><?= $resultadoMultiplicacion ?></td></tr>
<?php endfor; ?>
  </tbody>
</table>
<p>Suma de todos los resultados: <strong><?= $sumaDeResultados ?></strong></p>
