// LÓGICA DE AUTENTICACIÓN

const loginForm = document.getElementById('login-form');
const loginBtn = document.getElementById('login-btn');
const errorMsg = document.getElementById('login-error');

// Toggle Password Visibility
const togglePassword = document.getElementById('togglePassword');
const passwordInput = document.getElementById('password');

if (togglePassword) {
    togglePassword.addEventListener('click', function () {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        this.classList.toggle('fa-eye');
        this.classList.toggle('fa-eye-slash');
    });
}

// Manejo del Login
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        // UI Loading State
        const originalBtnContent = loginBtn.innerHTML;
        loginBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Cargando...';
        loginBtn.disabled = true;
        errorMsg.style.display = 'none';

        // Intentar Login con Firebase
        auth.signInWithEmailAndPassword(email, password)
            .then((userCredential) => {
                // Login exitoso
                console.log("Usuario logueado:", userCredential.user);
                checkUserRole(userCredential.user);
            })
            .catch((error) => {
                // Error en login
                console.error("Error:", error);
                loginBtn.innerHTML = originalBtnContent;
                loginBtn.disabled = false;

                // Mostrar error amigable
                let message = "Error al iniciar sesión";
                if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password') {
                    message = "Correo o contraseña incorrectos";
                } else if (error.code === 'auth/invalid-email') {
                    message = "El correo no es válido";
                }

                const errorSpan = errorMsg.querySelector('span');
                if (errorSpan) errorSpan.textContent = message;
                errorMsg.style.display = 'flex';
            });
    });
}

// Función para verificar rol y redirigir
function checkUserRole(user) {
    // 1. Safety Check: Maestro Admin (Hardcoded por seguridad)
    if (user.email === 'claseabc@outlook.es') {
        window.location.href = 'docente.html';
        return;
    }

    // 2. Verificar Rol Real en Firestore
    db.collection('users').doc(user.uid).get()
        .then(doc => {
            if (doc.exists) {
                const data = doc.data();
                const role = data.role; // 'admin', 'teacher', 'student'

                if (role === 'admin' || role === 'teacher') {
                    window.location.href = 'docente.html';
                } else {
                    // Por defecto, todos los demás van al aula
                    window.location.href = 'aula.html';
                }
            } else {
                // Usuario existe en Auth pero no en DB (Raro, pero posible)
                // Asumimos estudiante por defecto
                console.warn("Usuario sin registro en DB. Redirigiendo a Aula.");
                window.location.href = 'aula.html';
            }
        })
        .catch(error => {
            console.error("Error verificando rol:", error);
            // Mostrar error en UI (usando el elemento existente si es posible)
            const errorMsg = document.getElementById('login-error');
            if (errorMsg) {
                const loginBtn = document.getElementById('login-btn');
                if (loginBtn) {
                    loginBtn.innerHTML = '<span>Ingresar</span><i class="fas fa-arrow-right"></i>';
                    loginBtn.disabled = false;
                }
                const errorSpan = errorMsg.querySelector('span');
                if (errorSpan) errorSpan.textContent = "Error de conexión. Intenta de nuevo.";
                errorMsg.style.display = 'flex';
            } else {
                alert("Error de conexión verificando tu cuenta.");
            }
        });
}

// Auth Guard (Protección de rutas)
// Usar en aula.html y docente.html
function requireAuth() {
    auth.onAuthStateChanged(user => {
        if (!user) {
            window.location.href = 'login.html';
        }
    });
}
