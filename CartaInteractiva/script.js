function cambiarPantalla(id){


document
.querySelectorAll(".pantalla")
.forEach(p=>{
p.classList.remove("activa");
});


document
.getElementById(id)
.classList.add("activa");


}



// Animación buzón

function abrirBuzon(){


let buzon =
document.getElementById("buzon");


let frames=[

"buzon_1.png",
"buzon_2.png",
"buzon_3.png",
"buzon_4.png",
"buzon_5.png"

];


let i=0;


let anim=setInterval(()=>{


buzon.src=
"assets/buzon/"+frames[i];


i++;


if(i>=frames.length){

clearInterval(anim);


setTimeout(()=>{

cambiarPantalla("carta");

},500);


}


},150);



}




// Animación regalo


function abrirRegalo(){


cambiarPantalla("regalo");


let img=
document.getElementById("regaloAnimacion");


let frames=[

"regalo_1.png",
"regalo_2.png",
"regalo_3.png",
"regalo_4.png",
"regalo_5.png"

];


let i=0;


let anim=setInterval(()=>{


img.src=
"assets/regalo/"+frames[i];


i++;


if(i>=frames.length){


clearInterval(anim);


setTimeout(()=>{

cambiarPantalla("menu");

},700);


}


},150);


}

// cambiar secciones del menú

function mostrarSeccion(id){


    let secciones =
    document.querySelectorAll(".seccion");


    secciones.forEach(seccion=>{

        seccion.classList.remove("activa");

    });



    document
    .getElementById(id)
    .classList.add("activa");


}

const canciones = document.querySelectorAll(".cancion");

const audio = document.getElementById("audioPlayer");
if (audio) {
    audio.volume = 0.35; // volumen máximo (50%)
}

const botonPlay = document.getElementById("playPause");


canciones.forEach(cancion => {


    cancion.addEventListener("click",()=>{


        // quitar selección anterior

        canciones.forEach(c=>{
            c.classList.remove("activa");
        });


        // marcar canción actual

        cancion.classList.add("activa");


        // cargar canción

        audio.src =
        cancion.dataset.audio;


        audio.play();


        botonPlay.textContent="⏸";

        barraProgreso.value = 0;

        tiempoActual.textContent = "00:00";


    });


});

botonPlay.addEventListener("click",()=>{


    if(audio.paused){

        audio.play();

        botonPlay.textContent="⏸";

    }

    else{

        audio.pause();

        botonPlay.textContent="▶";

    }


});

const audioPlayer = document.getElementById("audioPlayer");

const barraProgreso = document.getElementById("barraProgreso");

const tiempoActual = document.getElementById("tiempoActual");

const duracion = document.getElementById("duracion");

function formatoTiempo(segundos){

    let minutos = Math.floor(segundos / 60);

    let segundosRestantes = Math.floor(segundos % 60);


    if(segundosRestantes < 10){

        segundosRestantes = "0" + segundosRestantes;

    }


    return minutos + ":" + segundosRestantes;

}

audioPlayer.addEventListener("timeupdate",()=>{


    tiempoActual.textContent =
    formatoTiempo(audioPlayer.currentTime);


    barraProgreso.value =
    (audioPlayer.currentTime / audioPlayer.duration) * 100;


});

audioPlayer.addEventListener("loadedmetadata",()=>{


    duracion.textContent =
    formatoTiempo(audioPlayer.duration);


});

barraProgreso.addEventListener("input",()=>{


    audioPlayer.currentTime =
    (barraProgreso.value / 100) *
    audioPlayer.duration;


});

