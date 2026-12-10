# Onda Pets — Clínica Veterinaria

Aplicación web local para gestión de clínica veterinaria con vista pública para clientes y **panel administrativo (dashboard)** para personal clínico.

---

## Módulos

### Vista pública (clientes)
| Sección | Descripción |
|---------|-------------|
| **Inicio** | Hero, tarjetas de servicios y tablero de citas médicas en tiempo real |
| **Citas en vivo** | Vista del tablero clínico con scroll automático |
| **Carnet** | Carnet veterinario digital con datos de mascota, responsable y registro de vacunas |
| **Productos** | Catálogo de productos con filtros, búsqueda y carrito de compras (MXN) |
| **Contacto** | Formulario de agendamiento de citas con selector de horario y motivo |

### Panel Administrativo (Dashboard)
| Sección | Descripción |
|---------|-------------|
| **Citas en vivo** | Agenda del día con búsqueda, filtros y KPIs (en consulta / espera / confirmadas) |
| **Expedientes Médicos** | Gestión de historial clínico: KPIs (total pacientes, consultas semanales, vacunas próximas), tabla con búsqueda en tiempo real, filtros por especie (Caninos / Felinos), paginación, modal para nuevo expediente e historial de detalle |
| **Inventario de la Clínica** | Control de insumos: KPIs (total / óptimo / bajo / agotado), tabla interactiva con botones `−` / `+` para ajustar stock en vivo, barra visual de cantidad, badge de estado dinámico (Óptimo / Bajo / Agotado), filtros por estado y categoría, modal para añadir producto y exportar CSV |

El layout administrativo incluye un **sidebar lateral fijo** (`240px`) en verde bosque oscuro con navegación por íconos, tarjeta de perfil del administrador, **topbar** con indicador de alertas de stock bajo/agotado y botón de salida rápida.

---

## Instalación y ejecución local

### Requisitos
- **XAMPP** (Apache + MySQL/MariaDB + PHP 8.x)

### Pasos

1. **Clonar o copiar** la carpeta `onda-pets` dentro de `C:\xampp\htdocs\`.

2. **Iniciar servicios** desde el Panel de Control de XAMPP:
   - Apache
   - MySQL

3. **Configurar la conexión** en [`config.php`](config.php):
   ```php
   const DB_HOST = '127.0.0.1';
   const DB_PORT = 3307;   // Ajustar al puerto de tu MySQL
   const DB_NAME = 'onda_pets';
   const DB_USER = 'root';
   const DB_PASS = '';      // Vacío en XAMPP por defecto
   ```

4. **Importar la base de datos** desde phpMyAdmin o consola:
   ```
   mysql -h 127.0.0.1 -P 3307 -u root < database.sql
   ```

5. **Abrir en el navegador:**
   ```
   http://localhost/onda-pets/
   ```

---

## Credenciales de Prueba

### Cliente
| Campo | Valor |
|-------|-------|
| Ruta de acceso | `http://localhost/onda-pets/` → Iniciar sesión |
| Correo | `demo@ondapets.com` |
| Contraseña | `OndaPets123` |

### Administrador
| Campo | Valor |
|-------|-------|
| Ruta de acceso | [`http://localhost/onda-pets/#admin`](http://localhost/onda-pets/#admin) |
| Correo | `admin@ondapets.com` |
| Contraseña | `OndaPets123` |

> Al iniciar sesión como administrador se accede al **Dashboard de gestión clínica** con sidebar lateral, Citas en vivo, Expedientes Médicos e Inventario de la Clínica. Desde la barra de navegación pública también aparece un enlace **Panel Admin** si la sesión es de administrador.

---

## Estructura del proyecto

```
onda-pets/
├── index.html          # Punto de entrada (SPA)
├── app.js              # Lógica: vistas públicas + dashboard admin
├── estilos.css          # Estilos: tema público + layout administrativo
├── api.php             # API REST (sesión, CRUD, inventario, expedientes)
├── config.php          # Configuración de conexión MySQL
├── database.sql        # Esquema y datos iniciales (usuarios, inventario, expedientes)
├── prueba.php          # Verificación de conexión a MySQL
├── golden-retriever.svg # Imagen SVG del carnet de ejemplo
├── producto[0-3].jpg   # Fotografías de productos
├── LEEME.txt           # Notas de actualización
└── README.txt          # Notas originales del proyecto
```

---

## Stack tecnológico

- **Frontend:** HTML5, CSS3 (variables CSS, grid, flexbox), JavaScript ES2020+ (SPA con hash routing)
- **Backend:** PHP 8.x (PDO, sesiones, CSRF)
- **Base de datos:** MariaDB / MySQL (utf8mb4)
- **Servidor:** Apache (XAMPP)

---

Proyecto local de prueba. Antes de publicar requiere revisión de seguridad, HTTPS, protección contra abuso y retirar las cuentas demo.
