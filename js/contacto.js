const formContacto = document.getElementById('form-contacto');
const estadoContacto = document.getElementById('contacto-estado');

if (formContacto) {
    formContacto.addEventListener('submit', function (e) {
        e.preventDefault();

        const nombre = document.getElementById('contacto-nombre').value.trim();
        const correo = document.getElementById('contacto-correo').value.trim();
        const telefono = document.getElementById('contacto-telefono').value.trim();
        const asunto = document.getElementById('contacto-asunto').value;
        const mensaje = document.getElementById('contacto-mensaje').value.trim();

        // Validar campos vacíos
        if (!nombre) {
            mostrarEstadoContacto('Por favor, escribe tu nombre completo.', '#f87171');
            return;
        }

        // Validar formato de correo electrónico
        const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!correo || !regexCorreo.test(correo)) {
            mostrarEstadoContacto('Ingresa un correo electrónico válido (ej. correo@dominio.com).', '#f87171');
            return;
        }

        // Validar teléfono solo si el usuario escribió algo (10 dígitos)
        if (telefono !== '' && !/^\d{10}$/.test(telefono)) {
            mostrarEstadoContacto('El teléfono debe tener exactamente 10 dígitos numéricos.', '#f87171');
            return;
        }

        if (!asunto) {
            mostrarEstadoContacto('Selecciona el motivo de tu contacto.', '#f87171');
            return;
        }

        if (mensaje.length < 10) {
            mostrarEstadoContacto('Escribe un mensaje más detallado (mínimo 10 caracteres).', '#f87171');
            return;
        }

        // Si todo está correcto
        mostrarEstadoContacto('¡Mensaje enviado con éxito! Nos pondremos en contacto contigo pronto.', '#4ade80');
        formContacto.reset();
    });
}

function mostrarEstadoContacto(texto, color) {
    estadoContacto.textContent = texto;
    estadoContacto.style.color = color;
}