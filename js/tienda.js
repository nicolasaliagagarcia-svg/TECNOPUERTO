var carrito = JSON.parse(localStorage.getItem("carrito")) || [];

function guardar() {
	localStorage.setItem("carrito", JSON.stringify(carrito));
	actualizarContador();
}

function actualizarContador() {
	var contador = document.getElementById("contador");
	var cantidad = 0;
	for (var i = 0; i < carrito.length; i++) {
		cantidad = cantidad + carrito[i].cantidad;
	}
	contador.innerHTML = cantidad;
}

function agregar(boton, codigo, nombre, precio) {
	var encontrado = false;
	for (var i = 0; i < carrito.length; i++) {
		if (carrito[i].codigo == codigo) {
			carrito[i].cantidad++;
			encontrado = true;
		}
	}
	if (!encontrado) {
		carrito.push({ codigo: codigo, nombre: nombre, precio: precio, cantidad: 1 });
	}
	guardar();

	boton.value = "Agregado";
	boton.className = "boton agregado";
	setTimeout(function () {
		boton.value = "Agregar";
		boton.className = "boton";
	}, 1200);

	var contador = document.getElementById("contador");
	contador.className = "salta";
	setTimeout(function () {
		contador.className = "";
	}, 300);
}

function calcularTotal() {
	var total = 0;
	for (var i = 0; i < carrito.length; i++) {
		total = total + carrito[i].precio * carrito[i].cantidad;
	}
	return total;
}

function mostrarCarrito() {
	var tabla = document.getElementById("tabla-carrito");
	if (tabla) {
		while (tabla.rows.length > 1) {
			tabla.deleteRow(1);
		}
		if (carrito.length == 0) {
			var vacia = tabla.insertRow();
			var celda = vacia.insertCell();
			celda.colSpan = 4;
			celda.innerHTML = "Tu carrito está vacío.";
		}
		for (var i = 0; i < carrito.length; i++) {
			var fila = tabla.insertRow();
			fila.insertCell().innerHTML = carrito[i].nombre;
			fila.insertCell().innerHTML = carrito[i].cantidad;
			fila.insertCell().innerHTML = "S/ " + (carrito[i].precio * carrito[i].cantidad).toFixed(2);
			fila.insertCell().innerHTML = '<input type="button" class="boton gris" value="Quitar" onclick="quitar(' + i + ')">';
		}
	}
	var total = document.getElementById("total");
	if (total) {
		total.innerHTML = "S/ " + calcularTotal().toFixed(2);
	}
}

function quitar(i) {
	carrito.splice(i, 1);
	guardar();
	mostrarCarrito();
}

function vaciar() {
	carrito = [];
	guardar();
	mostrarCarrito();
}

function pagar() {
	if (carrito.length == 0) {
		alert("Tu carrito está vacío");
		return false;
	}
	var nombre = document.getElementById("nombre").value;
	var metodo = document.getElementById("metodo").value;
	document.getElementById("mensaje").innerHTML = "Gracias " + nombre + ", tu pedido por S/ " + calcularTotal().toFixed(2) + " con " + metodo + " fue registrado.";
	document.getElementById("form-pago").reset();
	vaciar();
	return false;
}

function ingresar() {
	var correo = document.getElementById("correo").value;
	localStorage.setItem("usuario", correo);
	document.getElementById("mensaje").innerHTML = "Bienvenido, " + correo;
	mostrarUsuario();
	return false;
}

function salir() {
	localStorage.removeItem("usuario");
	mostrarUsuario();
	document.getElementById("mensaje").innerHTML = "Cerraste sesión.";
}

function mostrarUsuario() {
	var usuario = localStorage.getItem("usuario");
	var texto = document.getElementById("usuario");
	if (!texto) {
		return;
	}
	if (usuario) {
		texto.innerHTML = "Hola, " + usuario;
	} else {
		texto.innerHTML = '<a href="login.html">Ingresar</a>';
	}
}

function enviarConsulta() {
	var nombre = document.getElementById("nombre").value;
	document.getElementById("mensaje").innerHTML = "Gracias " + nombre + ", te responderemos pronto.";
	return false;
}

var fotos = document.getElementsByClassName("slide");
var actual = 0;

function cambiarFoto() {
	fotos[actual].className = "slide";
	actual++;
	if (actual == fotos.length) {
		actual = 0;
	}
	fotos[actual].className = "slide visible";
}

if (fotos.length > 0) {
	setInterval(cambiarFoto, 4000);
}

var contenido = document.getElementById("contenido");
contenido.style.opacity = 0;
contenido.style.transform = "translateY(15px)";
setTimeout(function () {
	contenido.style.opacity = 1;
	contenido.style.transform = "translateY(0)";
}, 50);

var menu = document.querySelector(".nav");
window.addEventListener("scroll", function () {
	if (window.scrollY > 90) {
		menu.classList.add("scrolled");
	} else {
		menu.classList.remove("scrolled");
	}
});

function contarPrecio(elemento) {
	var final = parseFloat(elemento.innerHTML.replace("S/ ", ""));
	var valor = 0;
	var paso = final / 30;
	var intervalo = setInterval(function () {
		valor = valor + paso;
		if (valor >= final) {
			valor = final;
			clearInterval(intervalo);
		}
		elemento.innerHTML = "S/ " + valor.toFixed(2);
	}, 25);
}

var animados = document.querySelectorAll(".producto, h2, h3, .bienvenida, .tabla, .formulario, .derecha");
for (var i = 0; i < animados.length; i++) {
	animados[i].classList.add("oculto");
}

var observador = new IntersectionObserver(function (entradas) {
	for (var i = 0; i < entradas.length; i++) {
		if (entradas[i].isIntersecting) {
			var elemento = entradas[i].target;
			elemento.style.transitionDelay = (i * 0.1) + "s";
			elemento.classList.add("aparece");
			var precio = elemento.querySelector(".precio");
			if (precio) {
				contarPrecio(precio);
			}
			observador.unobserve(elemento);
			setTimeout(function (e) {
				e.style.transitionDelay = "0s";
			}, 800, elemento);
		}
	}
}, { threshold: 0.15 });

for (var i = 0; i < animados.length; i++) {
	observador.observe(animados[i]);
}

var botones = document.querySelectorAll(".boton");
for (var i = 0; i < botones.length; i++) {
	botones[i].addEventListener("mousemove", function (e) {
		var caja = this.getBoundingClientRect();
		var x = (e.clientX - caja.left - caja.width / 2) * 0.25;
		var y = (e.clientY - caja.top - caja.height / 2) * 0.25;
		this.style.transform = "translate(" + x + "px, " + y + "px)";
	});
	botones[i].addEventListener("mouseleave", function () {
		this.style.transform = "translate(0, 0)";
	});
}

var enlaces = document.querySelectorAll("a");
for (var i = 0; i < enlaces.length; i++) {
	enlaces[i].addEventListener("click", function (e) {
		var destino = this.getAttribute("href");
		if (destino.indexOf(".html") > 0 && destino.indexOf("http") != 0) {
			e.preventDefault();
			document.body.classList.add("saliendo");
			setTimeout(function () {
				window.location.href = destino;
			}, 300);
		}
	});
}

mostrarUsuario();
mostrarCarrito();
actualizarContador();
