<?php
date_default_timezone_set('Europe/Madrid'); // si no, en Docker suele salir en UTC

$informacionSistema = [
    'hora_del_servidor'      => date('H:i:s'),
    'fecha_del_servidor'     => date('d/m/Y'),
    'sistema_operativo'      => php_uname('s') . ' ' . php_uname('r'),
    'nombre_del_equipo'      => gethostname(),
    'version_de_php'         => phpversion(),
    'software_del_servidor'  => $_SERVER['SERVER_SOFTWARE'] ?? 'desconocido',
    'ip_del_cliente'         => $_SERVER['REMOTE_ADDR'],
    'navegador_del_cliente'  => $_SERVER['HTTP_USER_AGENT'],
    'memoria_usada_en_kb'    => round(memory_get_usage() / 1024, 2),
];

header('Content-Type: application/json; charset=utf-8');
echo json_encode($informacionSistema);