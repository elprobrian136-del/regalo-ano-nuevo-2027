

// ==================================
// TEMPORIZADOR DE AÑO NUEVO 2027
// ==================================

const fechaObjetivo = new Date(
    "2027-01-01T00:00:00-05:00"
).getTime();

const dias = document.getElementById("dias");
const horas = document.getElementById("horas");
const minutos = document.getElementById("minutos");
const segundos = document.getElementById("segundos");

const estado = document.getElementById("estado");
const boton = document.getElementById("boton");

let temporizador;


// ACTUALIZAR EL CONTADOR

function actualizarTiempo() {

    const ahora = Date.now();
    const diferencia = fechaObjetivo - ahora;

    if (diferencia <= 0) {

        dias.textContent = "00";
        horas.textContent = "00";
        minutos.textContent = "00";
        segundos.textContent = "00";

        estado.textContent = "¡Llegó nuestra sorpresa!";

        boton.disabled = false;
        boton.textContent = "✦ Abrir mi sorpresa ✦";

        clearInterval(temporizador);

        return;
    }

    const d = Math.floor(
        diferencia / 86400000
    );

    const h = Math.floor(
        (diferencia % 86400000) / 3600000
    );

    const m = Math.floor(
        (diferencia % 3600000) / 60000
    );

    const s = Math.floor(
        (diferencia % 60000) / 1000
    );

    dias.textContent = String(d).padStart(2, "0");
    horas.textContent = String(h).padStart(2, "0");
    minutos.textContent = String(m).padStart(2, "0");
    segundos.textContent = String(s).padStart(2, "0");

}


// INICIAR TEMPORIZADOR

actualizarTiempo();

temporizador = setInterval(
    actualizarTiempo,
    1000
);


// ==================================
// ABRIR LA SORPRESA
// ==================================

boton.addEventListener("click", function() {

    // SEGURIDAD: COMPROBAR LA FECHA

    if (Date.now() < fechaObjetivo) {
        return;
    }

    document.getElementById("portada").style.display = "none";

    document.getElementById("sorpresa").classList.add("activa");

    window.scrollTo(0, 0);

    // INICIAR DESPLAZAMIENTO AUTOMÁTICO

    iniciarDesplazamiento();

});


// ==================================
// DESPLAZAMIENTO DE FOTOGRAFÍAS
// ==================================

let desplazamiento;

function iniciarDesplazamiento() {

    clearInterval(desplazamiento);

    desplazamiento = setInterval(function() {

        const finalPagina =
            document.documentElement.scrollHeight -
            window.innerHeight;

        if (window.scrollY >= finalPagina - 2) {

            clearInterval(desplazamiento);

            return;
        }

        window.scrollBy(0, 1);

    }, 35);

}


// ==================================
// CONTROL DE MÚSICA
// ==================================

const musica = document.getElementById("musica");

const musicaBoton = document.getElementById("musicaBoton");


// INTENTAR REPRODUCIR AL ENTRAR

async function iniciarMusica() {

    try {

        await musica.play();

        musicaBoton.textContent = "♫ Detener música";

    } catch (error) {

        musicaBoton.textContent = "♫ Reproducir música";

    }

}


// BOTÓN PARA CONTROLAR LA MÚSICA

musicaBoton.addEventListener("click", async function() {

    if (musica.paused) {

        await iniciarMusica();

    } else {

        musica.pause();

        musicaBoton.textContent = "♫ Reproducir música";

    }

});


// INTENTO AUTOMÁTICO AL CARGAR LA PÁGINA

iniciarMusica();
