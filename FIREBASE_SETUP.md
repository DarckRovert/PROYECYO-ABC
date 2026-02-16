# ⚡ Guía Rápida: Activar tu Usuario Admin

Para que el correo `claseabc@outlook.es` y la clave `claseabc123` funcionen, el "cerebro" (Firebase) debe saber que existen.

Sigue estos 3 pasos exactos (toma 2 minutos):

## Paso 1: Obtener las Llaves (Si aún tienes "API_KEY_AQUI")
1.  Entra a [console.firebase.google.com](https://console.firebase.google.com/) con tu Gmail.
2.  Crea un proyecto nuevo (ej: "Academia-ABC").
3.  Ve a la **Ruedita ⚙️ > Configuración del proyecto**.
4.  Baja hasta el final y elige el ícono **</> (Web)**.
5.  Ponle nombre (ej: "Web") y dale "Registrar app".
6.  Copia el bloque de código que dice `const firebaseConfig = { ... };`.
7.  Pégalo dentro del archivo `firebase-config.js` de tu carpeta `PROYECTO ABC`.

## Paso 2: Activar Usuarios
1.  En el menú izquierdo de Firebase, ve a **Compilación > Authentication**.
2.  Dale a "Comenzar".
3.  Haz clic en **Correo electrónico/contraseña** y actívalo (Habilitar). Dale "Guardar".

## Paso 3: Crear Tu Usuario Admin
1.  Ahí mismo en **Authentication**, ve a la pestaña **Users**.
2.  Dale al botón **"Agregar usuario"**.
3.  Escribe el correo: `claseabc@outlook.es`
4.  Escribe la contraseña: `claseabc123`
5.  Dale "Agregar usuario".

---

## ¡Listo! 🚀
Ahora ve a tu archivo `login.html`, pon esos datos y entrarás directo al **Panel Docente**.
