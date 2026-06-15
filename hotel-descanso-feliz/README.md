# 🏨 Hotel Descanso Feliz — Sistema de Gestión

**Proyecto SENA · Desarrollo Front-End Web**

---

## 📌 1. Descripción del Problema

El **Hotel Descanso Feliz** opera con un sistema completamente manual para gestionar sus reservas: libretas físicas, hojas de cálculo en papel y llamadas telefónicas. Esto genera pérdida de información, doble ocupación de habitaciones, falta de control sobre el inventario de habitaciones y demoras en la atención a los huéspedes.

**Necesidad identificada:** Desarrollar un sistema web front-end que permita al personal del hotel digitalizar y agilizar los procesos de registro de huéspedes, reservas, consulta de disponibilidad y gestión de check-in/check-out.

---

## 👥 2. Identificación de Actores

| Actor | Descripción |
|---|---|
| **Huésped** | Persona que visita el hotel y desea reservar una habitación |
| **Recepcionista** | Personal del hotel que registra huéspedes y gestiona reservas |
| **Administrador** | Gestiona el sistema, habitaciones y tiene acceso completo |

---

## 📊 3. Diagrama de Casos de Uso

```
┌─────────────────────────────────────────────────────────┐
│                SISTEMA HOTEL DESCANSO FELIZ              │
│                                                          │
│  [Registrar Huésped] ◄──────────── Recepcionista        │
│  [Reservar Habitación] ◄────────── Recepcionista        │
│  [Consultar Disponibilidad] ◄───── Recepcionista / Huésped│
│  [Realizar Check-In] ◄──────────── Recepcionista        │
│  [Realizar Check-Out] ◄─────────── Recepcionista        │
│  [Iniciar Sesión] ◄─────────────── Admin / Recepcionista│
│  [Ver Habitaciones] ◄───────────── Huésped / Staff      │
└─────────────────────────────────────────────────────────┘
```

---

## 📖 4. Cinco Historias de Usuario

### HU-01: Registro de Huésped
**Como** recepcionista,  
**quiero** registrar los datos personales de un huésped (nombre, documento, email, teléfono),  
**para que** quede guardado en el sistema y pueda ser vinculado a una reserva.

**Criterios de aceptación:**
- Campos obligatorios: nombre, apellido, tipo doc, número doc, email, teléfono.
- Se muestra confirmación visual al guardar.
- El huésped aparece en la lista de registrados.

---

### HU-02: Reservar Habitación
**Como** recepcionista o huésped,  
**quiero** seleccionar una habitación disponible y asignarle fechas de entrada/salida,  
**para que** la habitación quede reservada y no sea asignada a otra persona.

**Criterios de aceptación:**
- Solo se muestran habitaciones con estado "libre".
- El sistema calcula automáticamente el costo total.
- La habitación cambia de estado a "reservada" tras confirmar.

---

### HU-03: Consultar Disponibilidad
**Como** recepcionista,  
**quiero** ver todas las habitaciones con su estado actual (libre, ocupada, reservada),  
**para que** pueda informar rápidamente a un huésped qué opciones hay disponibles.

**Criterios de aceptación:**
- Tabla con todas las habitaciones y su estado en tiempo real.
- Filtros por tipo de habitación y por estado.
- Colores diferenciados por estado.

---

### HU-04: Gestionar Check-In
**Como** recepcionista,  
**quiero** buscar una reserva confirmada por nombre o ID y procesarle el check-in,  
**para que** la habitación quede marcada como "ocupada" y se registre la hora de llegada.

**Criterios de aceptación:**
- Buscador funcional por nombre, documento o ID de reserva.
- Botón de check-in disponible solo para reservas confirmadas.
- Se registra fecha y hora del check-in.

---

### HU-05: Acceso al Sistema (Login)
**Como** miembro del staff del hotel,  
**quiero** ingresar con usuario y contraseña al sistema,  
**para que** solo el personal autorizado gestione reservas y huéspedes.

**Criterios de aceptación:**
- Formulario de login con validación.
- Mensaje de error si las credenciales son incorrectas.
- Redirección al inicio tras login exitoso.

---

## 🖼️ 5. Mockup / Boceto

```
┌──────────────────────────────────────────────────────┐
│ [🏨 Descanso Feliz] Inicio Habitaciones Reservar Disp Check-In [Acceso Staff] │
├──────────────────────────────────────────────────────┤
│                                                       │
│          ┌──────────────────────────────┐            │
│          │   HOTEL DESCANSO FELIZ       │            │
│          │   "Donde cada noche es       │            │
│          │    un sueño hecho realidad"  │            │
│          │                              │            │
│          │  [Reservar ahora] [Disponib.]│            │
│          └──────────────────────────────┘            │
│                                                       │
│  48 hab. | 12+ años | 4.9★ | 24/7                   │
├──────────────────────────────────────────────────────┤
│  [Sencilla $120k] [Suite Doble $210k] [Presidencial] │
├──────────────────────────────────────────────────────┤
│     Servicios: Desayuno | WiFi | Parking | Piscina   │
└──────────────────────────────────────────────────────┘
```

---

## 🌐 6. Maquetación Front-End

**Tecnologías utilizadas:**
- HTML5 semántico
- CSS3 con variables CSS, Grid, Flexbox
- JavaScript vanilla (ES6+)
- localStorage para persistencia de datos
- Google Fonts: Playfair Display + Lato

**Paleta de colores:**
- Dorado: `#C9A84C`
- Oscuro: `#1A1814`
- Crema: `#F5F0E8`
- Verde musgo: `#4A5E45`

---

## 🗺️ 7. Menú de Navegación

```
Inicio → Habitaciones → Reservar → Disponibilidad → Check-In → [Acceso Staff]
```

- Navbar fijo con efecto blur al hacer scroll
- Hamburger menu en móvil
- Estado activo en la página actual

---

## 📁 Estructura del Proyecto

```
hotel-descanso-feliz/
├── index.html              ← Página principal
├── css/
│   └── main.css            ← Estilos globales
├── js/
│   └── main.js             ← Lógica principal + Store
└── pages/
    ├── login.html          ← Login del staff
    ├── habitaciones.html   ← Catálogo de habitaciones
    ├── reservar.html       ← Formulario de reserva
    ├── disponibilidad.html ← Consulta de disponibilidad
    ├── checkin.html        ← Gestión check-in/out
    └── huespedes.html      ← Registro de huéspedes
```

---

## 📋 Formularios Funcionales

### Formulario 1: Registro de Huésped (`huespedes.html`)
- Nombres, apellidos, tipo/número de documento
- Email, teléfono, ciudad de origen
- Validación de campos obligatorios
- Guardado en localStorage
- Tabla de huéspedes registrados en tiempo real

### Formulario 2: Reserva de Habitación (`reservar.html`)
- Datos del huésped + selección de habitación
- Fechas de entrada y salida
- Cálculo automático del precio total
- Actualización del estado de habitación
- Historial de reservas

---

## 🔐 Credenciales Demo

| Usuario | Contraseña | Rol |
|---|---|---|
| `admin` | `1234` | Administrador |
| `recep` | `hotel` | Recepcionista |

---

## 🚀 Cómo ejecutar

1. Abrir la carpeta en **VS Code**
2. Hacer clic derecho en `index.html`
3. Seleccionar **"Open with Live Server"**
4. El proyecto abre en `http://localhost:5500`

> No requiere instalación de dependencias, npm ni build tools.

---

## 📹 Video de Sustentación (3–5 min)

### Guión sugerido:
1. (0:00–0:30) Presentación del problema: reservas manuales del Hotel Descanso Feliz
2. (0:30–1:00) Actores identificados y casos de uso
3. (1:00–1:30) Historias de usuario (5 resumidas)
4. (1:30–2:30) Demo del sistema: navbar, inicio, login
5. (2:30–3:30) Demo formulario 1: Registro de huésped
6. (3:30–4:30) Demo formulario 2: Reservar habitación + disponibilidad
7. (4:30–5:00) Check-in y cierre del proyecto

---

*Proyecto desarrollado para SENA · Tecnólogo en Análisis y Desarrollo de Software*
