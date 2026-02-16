# 📘 Manual de Administración - Clase ABC (World Class)

**Versión:** 2.0 (Edición World Class)
**Creador:** Rodrigo Alejandro Vega Rojas (a.k.a **DarckRovert**)

Este manual explica cómo gestionar las nuevas funciones avanzadas de tu plataforma educativa.

---

## 1. 🎮 Sistema de Gamificación (Nivel Leyenda)
Tu aula ahora tiene un sistema automático de XP y Rangos.

### ¿Cómo funciona?
*   **XP por Asistencia:** Cada vez que un alumno marca "Asistencia", gana automáticamente **+10 XP**.
*   **XP por Notas:** (Próximamente) Al subir notas > 15, el sistema otorgará medallas "Cerebrito".
*   **Rangos:**
    *   🥉 **Cadete** (0 - 500 XP)
    *   🥈 **Piloto** (500 - 1500 XP)
    *   🥇 **Comandante** (1500 - 3000 XP)
    *   💎 **Leyenda** (> 3000 XP)

### Gestión
No necesitas hacer nada manual. El sistema calcula todo en tiempo real. Si quieres ajustar los rangos, edita la constante `RANKS` en `aula.html` (Línea ~683).

---

## 2. 🎥 LMS Tipo Netflix (Biblioteca)
Tus videos de YouTube ahora se ven como una plataforma de streaming profesional.

### ¿Cómo subir una clase?
1.  Ve a tu panel de Firebase Console -> Firestore Database.
2.  Colección: `biblioteca`.
3.  Añadir documento:
    *   `titulo`: "Física - Dinámica II"
    *   `tipo`: "video"
    *   `link`: "https://www.youtube.com/watch?v=VIDEO_ID"
    *   `thumbnail`: "(Opcional) URL de la imagen de portada"
    *   `fecha`: (Timestamp actual)

**Nota:** Si el link es de YouTube, el sistema lo detecta y lo abrirá en el **Cine Modal** dentro de la web. Si es un PDF/Drive, lo abrirá en otra pestaña.

---

## 3. 🤖 Profesor Willy AI (Tutor Virtual)
Un asistente 24/7 para tus alumnos.

### Capacidades Actuales (Demo)
Responde automáticamente a palabras clave:
*   "Examen" / "Nota" -> Les dice dónde ver sus notas.
*   "Pago" / "Mensualidad" -> Les guía al módulo de pagos.
*   "Física" -> Da una frase motivadora sobre física.
*   "Hola" -> Saluda cordialmente.

### Personalización
Para agregar más "respuestas inteligentes", edita la función `generateAIResponse` en `aula.html` (Al final del archivo).

---

## 4. 👪 Portal de Padres & WhatsApp
Herramienta para fidelizar a los padres.

### Flujo del Padre
1.  Entra a "Familia" en el menú lateral.
2.  Ve el Dashboard (Asistencia, Notas, Pagos).
3.  Ingresa su celular en la caja de WhatsApp.
4.  Clic en "Vincular" -> Se abre su WhatsApp con un mensaje pre-llenado para enviarte a ti.

**Tip:** Cuando recibas ese mensaje en tu WhatsApp real, guarda el número del padre en una lista de difusión para enviarles reportes.

---

## 5. 📱 PWA (App Móvil)
Tu web es instalable.

*   Diles a tus alumnos que entren desde Chrome en Android/iPhone.
*   Les aparecerá "Instalar Clase ABC".
*   Tendrán el ícono de la academia en su pantalla de inicio como una App nativa.

---

**Soporte Técnico:**
Para cambios profundos en el código, contactar a Rodrigo Alejandro Vega Rojas.
