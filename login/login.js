// login/login.js
function login(event) {
  event.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  // Datos "correctos" simulados
  const usuario = "test@correo.com";
  const clave = "1234";

  if (email === usuario && password === clave) {
    localStorage.setItem("logueado", "true");
    window.location.href = "/PaginaWeb_BaseDeDatosII/index.html"; // redirige después de login
  } else {
    document.getElementById("error").textContent = "Correo o contraseña incorrectos.";
  }
}