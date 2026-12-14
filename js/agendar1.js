// 1. Poner automáticamente la fecha de hoy bloqueada
function ponerFechaHoy() {
    let hoy = new Date();
    let anio = hoy.getFullYear();
    let mes = String(hoy.getMonth() + 1).padStart(2, '0');
    let dia = String(hoy.getDate()).padStart(2, '0');
    let fechaActual = `${anio}-${mes}-${dia}`;

    document.getElementById('fechaPedido').value = fechaActual;
    document.getElementById('fechaEntrega').min = fechaActual;
}

ponerFechaHoy();

// 2. Poner el precio automáticamente al elegir un evento
let selectEvento = document.getElementById('evento');
selectEvento.addEventListener('change', function () {
    let opcion = selectEvento.options[selectEvento.selectedIndex];
    let precio = opcion.getAttribute('data-precio') || 0;
    document.getElementById('precioTotal').value = precio;
});

// 3. Guardar el formulario sin repetir registros anteriores
let formAgenda = document.getElementById('form-agenda');
formAgenda.addEventListener("submit", function (e) {
    e.preventDefault();

    let nom = document.querySelector("#nombre").value.trim();
    let fPed = document.querySelector("#fechaPedido").value;
    let fEnt = document.querySelector("#fechaEntrega").value;
    let ev = document.querySelector("#evento").value;
    let prec = parseFloat(document.querySelector("#precioTotal").value);
    let ant = parseFloat(document.querySelector("#anticipo").value);
    let est = document.querySelector("#estatus").value;
    let desc = document.querySelector("#descripcion").value.trim();
    let msg = document.querySelector("#mensaje-estado");

    // Validaciones
    if (!nom || !fPed || !fEnt || !ev || isNaN(ant) || !est || !desc) {
        msg.textContent = "Por favor, completa todos los campos obligatorios.";
        msg.style.color = "#dc2626";
        return;
    }

    if (ant < 0 || ant > prec) {
        msg.textContent = "El anticipo no puede ser negativo ni mayor al precio del evento.";
        msg.style.color = "#dc2626";
        return;
    }

    if (fEnt < fPed) {
        msg.textContent = "La fecha de entrega no puede ser anterior a la fecha de pedido.";
        msg.style.color = "#dc2626";
        return;
    }

    let debe = prec - ant;

    // Creamos el objeto del pedido nuevo (y lo guardamos también en el arreglo de verDatos.js)
    let nuevoPedido = {
        nombre: nom,
        fechaPedido: fPed,
        fechaEntrega: fEnt,
        evento: ev,
        precio: prec,
        anticipo: ant,
        debe: debe,
        estatus: est,
        descripcion: desc
    };

    if (typeof pedidos !== "undefined") {
        pedidos.push(nuevoPedido);
    }

    // Agregamos SOLO la fila nueva a la tabla (sin repetir las anteriores)
    let tabla = document.getElementById("tablaPedidos");
    let f = document.createElement("tr");

    let cNombre = document.createElement("td");
    let cFPed = document.createElement("td");
    let cFEnt = document.createElement("td");
    let cEvento = document.createElement("td");
    let cPrecio = document.createElement("td");
    let cAnticipo = document.createElement("td");
    let cDebe = document.createElement("td");
    let cEstatus = document.createElement("td");
    let cDesc = document.createElement("td");
    let cAccion = document.createElement("td");

    cNombre.textContent = nuevoPedido.nombre;
    cFPed.textContent = nuevoPedido.fechaPedido;
    cFEnt.textContent = nuevoPedido.fechaEntrega;
    cEvento.textContent = nuevoPedido.evento;
    cPrecio.textContent = `$${nuevoPedido.precio}`;
    cAnticipo.textContent = `$${nuevoPedido.anticipo}`;
    cDebe.innerHTML = nuevoPedido.debe > 0 ? `<strong>$${nuevoPedido.debe}</strong>` : "<strong>Pagado</strong>";
    cEstatus.textContent = nuevoPedido.estatus;
    cDesc.textContent = nuevoPedido.descripcion;

    let btnEliminar = document.createElement("button");
    btnEliminar.type = "button";
    btnEliminar.textContent = "Eliminar";
    btnEliminar.className = "btn-eliminar";
    btnEliminar.setAttribute("onclick", "eliminarFila(this)");
    cAccion.appendChild(btnEliminar);

    f.appendChild(cNombre);
    f.appendChild(cFPed);
    f.appendChild(cFEnt);
    f.appendChild(cEvento);
    f.appendChild(cPrecio);
    f.appendChild(cAnticipo);
    f.appendChild(cDebe);
    f.appendChild(cEstatus);
    f.appendChild(cDesc);
    f.appendChild(cAccion);

    tabla.appendChild(f);

    msg.textContent = "¡Trabajo guardado en la tabla!";
    msg.style.color = "#16a34a";

    // Limpiar formulario y volver a poner la fecha de hoy
    formAgenda.reset();
    document.getElementById('precioTotal').value = 0;
    ponerFechaHoy();
    document.getElementById('nombre').focus();
});

// Función para eliminar la fila de la tabla
function eliminarFila(boton) {
    let fila = boton.closest("tr");
    fila.remove();
}