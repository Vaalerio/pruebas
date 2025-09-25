// auth.js
(function () {
  // Si no está logueado, redirigir al login
  if (localStorage.getItem("logueado") !== "true") {
    // Evita bucle infinito si ya estás en login.html
    if (!window.location.pathname.endsWith("login.html")) {
      window.location.href = "/PaginaWeb_BaseDeDatosII/login.html";
    }
  }
})();