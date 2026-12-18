<?php
$primerNumero = $_GET['primerNumero'];
$segundoNumero = $_GET['segundoNumero'];
$operacion = $_GET['operacion'];

switch ($operacion) {
    case 'sumar':
        $resultado = $primerNumero + $segundoNumero;
        break;
    case 'restar':
        $resultado = $primerNumero - $segundoNumero;
        break;
    case 'multiplicar':
        $resultado = $primerNumero * $segundoNumero;
        break;
    case 'dividir':
        if ($segundoNumero != 0) {
            $resultado = $primerNumero / $segundoNumero;
        } else {
            $resultado = "Error: División por cero";
        }
        break;
    default:
        $resultado = "Operación no válida" . htmlspecialchars($operacion);
};
echo json_encode(["resultado" => $resultado]);