
const inputIngredientes = document.getElementById('input-ingredientes');
const btnCocinar = document.getElementById('btn-cocinar');
const btnNuevaReceta = document.getElementById('btn-nueva-receta');
const btnLimpiar = document.getElementById('btn-limpiar');
const textoBtnEl = document.getElementById('texto-btn');
const estadoCarga = document.getElementById('estado-carga');
const tarjetaReceta = document.getElementById('tarjeta-receta');
const bannerError = document.getElementById('banner-error');
const textoError = document.getElementById('texto-error');
const tituloPlato = document.getElementById('titulo-plato');
const etiquetaDificultad = document.getElementById('etiqueta-dificultad');
const textoTiempo = document.getElementById('texto-tiempo');
const listaIngredientes = document.getElementById('lista-ingredientes');
const listaPasos = document.getElementById('lista-pasos');

function setCargando(activo) {
    btnCocinar.disabled = activo;
    textoBtnEl.textContent = activo ? 'Cocinando...' : '¡Cocinar con IA!';
    estadoCarga.classList.toggle('visible', activo);
    if (activo) tarjetaReceta.classList.remove('visible');
}

function mostrarError(mensaje) {
    textoError.textContent = mensaje;
    bannerError.classList.add('visible');
}

function ocultarError() {
    bannerError.classList.remove('visible');
}

function mostrarReceta(receta) {
    tituloPlato.textContent = receta.titulo_plato;
    etiquetaDificultad.textContent = receta.nivel_dificultad;
    textoTiempo.textContent = receta.tiempo_estimado;
    listaIngredientes.innerHTML = '';
    receta.lista_ingredientes.forEach(function (item) {
        const li = document.createElement('li');
        li.textContent = item;
        listaIngredientes.appendChild(li);
    });
    listaPasos.innerHTML = '';
    receta.pasos_preparacion.forEach(function (paso, i) {
        const li = document.createElement('li');
        li.className = 'item-paso';
        li.innerHTML =
            '<span class="numero-paso">' + (i + 1) + '</span>' +
            '<span>' + paso + '</span>';
        listaPasos.appendChild(li);
    });

    tarjetaReceta.classList.add('visible');
    tarjetaReceta.scrollIntoView({ behavior: 'smooth' });
}

async function generarReceta() {
    const ingredientes_usuario = inputIngredientes.value.trim();

    if (!ingredientes_usuario) {
        mostrarError('Escribe al menos un ingrediente.');
        return;
    }

    ocultarError();
    setCargando(true);

    try {
        const respuesta = await fetch('/generar_receta', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ingredientes: ingredientes_usuario })
        });

        const datos = await respuesta.json();

        if (!respuesta.ok) {
            throw new Error(datos.error || 'Error del servidor');
        }

        mostrarReceta(datos);

    } catch (error) {
        mostrarError(error.message);
    } finally {
        setCargando(false);
    }
}

btnCocinar.addEventListener('click', generarReceta);

btnNuevaReceta.addEventListener('click', function () {
    tarjetaReceta.classList.remove('visible');
    inputIngredientes.value = '';
    inputIngredientes.focus();
});

btnLimpiar.addEventListener('click', function () {
    inputIngredientes.value = '';
    inputIngredientes.focus();
    ocultarError();
    tarjetaReceta.classList.remove('visible');
});

inputIngredientes.addEventListener('keydown', function (evento) {
    if (evento.key === 'Enter' && (evento.ctrlKey || evento.metaKey)) {
        generarReceta();
    }
});
