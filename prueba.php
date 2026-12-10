<?php
header('Content-Type: text/html; charset=utf-8');
try {
    require_once __DIR__ . '/config.php';
    $conexion = db();
    echo '<h2>Conexión exitosa a MySQL</h2>';
    echo 'Base de datos: ' . htmlspecialchars((string) DB_NAME) . '<br>';
    echo 'Puerto: ' . htmlspecialchars((string) DB_PORT) . '<br>';
    echo '<h3>Tablas disponibles:</h3>';
    foreach ($conexion->query('SHOW TABLES') as $tabla) {
        echo htmlspecialchars($tabla[0]) . '<br>';
    }
} catch (Throwable $e) {
    echo '<h2>Error de conexión</h2>';
    echo htmlspecialchars($e->getMessage(), ENT_QUOTES, 'UTF-8');
}
