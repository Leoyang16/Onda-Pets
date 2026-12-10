ONDA PETS — MAMP
1. Copia la carpeta onda-pets a /Applications/MAMP/htdocs/ (Mac) o al Document Root configurado en MAMP.
2. Inicia Apache y MySQL. Abre phpMyAdmin desde WebStart de MAMP.
3. En Importar, selecciona database.sql y ejecuta la importación.
4. Revisa config.php: valores habituales MySQL 127.0.0.1:8889, root/root. Cambia según MAMP.
5. Abre http://localhost:8888/onda-pets/ (ajusta el puerto Apache si es diferente).
Cuenta: demo@ondapets.com / OndaPets123
El carrito se conserva en el navegador; cuentas, mascotas, productos, pedidos y solicitudes están en MySQL. Pago al recoger; no hay pasarela de pago ni envío de correo. El carnet es un registro personal, no certificado veterinario.
Proyecto local de prueba; antes de publicar requiere revisión de seguridad, HTTPS, protección contra abuso y retirar la cuenta demo. No guardar datos reales de clientes durante las pruebas.
