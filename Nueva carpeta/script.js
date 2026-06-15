// VARIABLES

let total = 0;
let pedido = [];

// AGREGAR PRODUCTOS AL CARRITO

function agregar(nombre, precio){

    pedido.push({
        nombre: nombre,
        precio: precio
    });

    total += precio;

    actualizarCarrito();
}

// ACTUALIZAR CARRITO

function actualizarCarrito(){

    let lista = document.getElementById("listaPedido");

    lista.innerHTML = "";

    pedido.forEach(producto => {

        let li = document.createElement("li");

        li.textContent =
        `${producto.nombre} - $${producto.precio} MXN`;

        lista.appendChild(li);

    });

    document.getElementById("totalPedido").textContent =
    `Total: $${total} MXN`;
}

// CAMBIAR ESTADO DE LAS MESAS

function cambiarMesa(mesa){

    if(mesa.classList.contains("disponible")){

        mesa.classList.remove("disponible");
        mesa.classList.add("ocupada");

    }else{

        mesa.classList.remove("ocupada");
        mesa.classList.add("disponible");

    }

    actualizarContadorMesas();
}

// CONTAR MESAS DISPONIBLES

function actualizarContadorMesas(){

    let disponibles =
    document.querySelectorAll(".mesa.disponible").length;

    document.getElementById("contadorMesas").textContent =
    `Mesas disponibles: ${disponibles}`;
}

// RESERVAR MESA

function reservarMesa(){

    let nombre =
    document.getElementById("nombreCliente").value;

    let hora =
    document.getElementById("horaReserva").value;

    let mensaje =
    document.getElementById("mensajeReserva");

    if(nombre === "" || hora === ""){

        mensaje.style.color = "red";
        mensaje.textContent =
        "Completa todos los campos.";

        return;
    }

    let mesasDisponibles =
    document.querySelectorAll(".mesa.disponible");

    if(mesasDisponibles.length === 0){

        mensaje.style.color = "red";
        mensaje.textContent =
        "No hay mesas disponibles.";

        return;
    }

    mesasDisponibles[0].classList.remove("disponible");
    mesasDisponibles[0].classList.add("ocupada");

    actualizarContadorMesas();

    mensaje.style.color = "green";
    mensaje.textContent =
    `Mesa reservada para ${nombre} a las ${hora}.`;

    document.getElementById("nombreCliente").value = "";
    document.getElementById("horaReserva").value = "";
}

// REALIZAR PAGO

function pagar(){

    let nombre =
    document.getElementById("nombrePago").value;

    let tarjeta =
    document.getElementById("tarjeta").value;

    if(nombre === "" || tarjeta === ""){

        alert("Completa todos los datos de pago.");

        return;
    }

    if(pedido.length === 0){

        alert("No hay productos en el pedido.");

        return;
    }

    generarTicket(nombre);

    alert("Pago realizado correctamente.");

    pedido = [];
    total = 0;

    actualizarCarrito();

    document.getElementById("nombrePago").value = "";
    document.getElementById("tarjeta").value = "";
}

// GENERAR TICKET

function generarTicket(cliente){

    let ticket =
`=========================
RESTAURANTE GOURMET
=========================

Cliente: ${cliente}

Productos:
`;

    pedido.forEach(producto => {

        ticket +=
`${producto.nombre} - $${producto.precio} MXN
`;

    });

    ticket += `
-------------------------
TOTAL: $${total} MXN
-------------------------

¡Gracias por su compra!
`;

    document.getElementById("ticketContenido").textContent =
    ticket;
}

// INICIAR CONTADOR AL CARGAR

window.onload = function(){

    actualizarContadorMesas();

}