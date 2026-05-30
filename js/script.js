
/*  ESTRELLAS */

const stars = document.getElementById("stars");

for(let i = 0; i < 300; i++){

    const star = document.createElement("div");
    star.classList.add("star");

    const size = Math.random() * 3 + 1;

    star.style.width = size + "px";
    star.style.height = size + "px";

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";

    star.style.animationDuration =
    (1 + Math.random() * 4) + "s";

    stars.appendChild(star);
}

/* ELEMENTOS*/

const letter = document.getElementById("letter");
const moon = document.getElementById("moon");
const music = document.getElementById("bgMusic");
const touchText = document.querySelector(".touch-text");

/* LUNA (CLICK CONTROLADO) */

let moonClicks = 0;

moon.addEventListener("click",()=>{

    moonClicks++;

    /* 🌙 PRIMER CLICK */
    if(moonClicks === 1){

        music.play().catch(()=>{});

        moon.style.filter =
        "drop-shadow(0 0 60px rgba(255,255,255,.6))";

        // FIX REAL DEL "TÓCAME"
        if(touchText){

            touchText.style.animation = "none";
            touchText.style.transition = "opacity .5s ease, transform .5s ease";
            touchText.style.opacity = "0";
            touchText.style.transform = "translateY(10px)";

            setTimeout(()=>{
                touchText.style.display = "none";
            },500);
        }
    }

    /* 🌙 SEGUNDO CLICK */
    if(moonClicks === 2){

        moon.animate(
        [
            {transform:"scale(1)"},
            {transform:"scale(1.05)"},
            {transform:"scale(1)"}
        ],
        { duration:900 }
        );
    }

    /* 🌙 TERCER CLICK */
    if(moonClicks === 3){

        moon.classList.add("moon-opened");

        letter.classList.remove("closed");
        letter.classList.add("open");

        setTimeout(startTyping,600);

        setTimeout(()=>{

            letter.scrollIntoView({
                behavior:"smooth"
            });

        },500);
    }

});

/* TEXTO CARTA*/

const message = `

(no busco presionarte a que me perdones sol que sepas loa rrepentido que estoy tqm😿)
Para mi Lunita 🌙😿

hola lunita, gracias por darme unos minutos de tu tiempo.

Sé que invadí tu espacio en un momento donde estabas vulnerable.

Sé que te hice sentir incómoda, triste y molesta.

Y eso me duele profundamente.

No porque estés enojada conmigo.

Sino porque fui yo quien te hizo sentir así.

Lo siento, Hailey.

No estoy aquí para pedirte que olvides lo que pasó.

Tampoco para que me perdones inmediatamente.

Estoy aquí porque necesito reconocer mi error.

Porque tú eres alguien demasiado importante para mí.

Desde que te conocí en la prepa todo fue poco a poco.

Conversación por conversación.

Risa por risa.

Momento por momento.

Hasta que un día me di cuenta de que me estaba enamorando.

Me enamoré de tu forma de ser.

De tu sonrisa.

De cómo me haces reír.

De cómo consigues que incluso los días difíciles parezcan más ligeros.

Y cuando comenzabas a abrirme un espacio en tu corazón...

Yo cometí un error.

Uno que nunca debí cometer.

No puedo cambiar el pasado.

Pero sí puedo aprender de él.

Siempre te he llamado Lunita.

Porque amo la luna.

Y porque para mí tú eres exactamente eso.

La luna que ilumina mis noches más oscuras.

La luz que aparece cuando todo parece demasiado oscuro.

No sé qué pasará mañana.

No sé si volveremos a estar juntos.

No sé si volverás a quererme.

Pero sí sé algo.

Lo que siento por ti es real.

Y aunque hoy exista distancia entre nosotros...

Sigo deseando tu felicidad.

Gracias por existir.

Gracias por cada risa.

Gracias por cada momento.

Y gracias por haberme permitido conocerte.

Te quiero muchísimo.

Con amor,

lich 🌙😿
`;

const typingText =
document.getElementById("typing-text");

let index = 0;
let started = false;

function startTyping(){

    if(started) return;

    started = true;

    function type(){

        if(index < message.length){

            typingText.innerHTML += message.charAt(index);
            index++;

            setTimeout(type, 35);
        }
    }

    type();
}


/* FLORES (MINI JUEGO PARA EL AUTISMO DE MI MUJER) */

const flowersContainer =
document.getElementById("flowers");

const flowers = [
    "🌹","🌷","🌼","🌸","🐱","😺","😿","🐈"
];

function createFlower(){

    const flower = document.createElement("div");
    flower.classList.add("flower");

    flower.innerHTML =
    flowers[Math.floor(Math.random()*flowers.length)];

    flower.style.left = Math.random()*100 + "%";
    flower.style.animationDuration = (8 + Math.random()*10) + "s";
    flower.style.fontSize = (20 + Math.random()*25) + "px";

    /* 🎮 CLICK INTERACTIVO */
    flower.style.cursor = "pointer";
    flower.style.userSelect = "none";

    flower.addEventListener("click",(e)=>{

        // detener caída
        flower.style.animation = "none";

        // efecto explosión
        flower.style.transform = "scale(1.8)";
        flower.style.opacity = "0";

        // partículas ✨
        for(let i = 0; i < 8; i++){

            const p = document.createElement("div");
            p.innerHTML = "✨";
            p.style.position = "absolute";
            p.style.left = e.pageX + "px";
            p.style.top = e.pageY + "px";
            p.style.pointerEvents = "none";
            p.style.transition = "0.6s ease";
            p.style.fontSize = "18px";
            p.style.zIndex = "999";

            document.body.appendChild(p);

            setTimeout(()=>{

                p.style.transform =
                `translate(${Math.random()*100-50}px, ${Math.random()*100-50}px)`;

                p.style.opacity = "0";

            },10);

            setTimeout(()=>p.remove(),600);
        }

        setTimeout(()=>flower.remove(),200);
    });

    flowersContainer.appendChild(flower);

    setTimeout(()=>flower.remove(),18000);
}

setInterval(createFlower,700);
/* PARTÍCULAS */

document.addEventListener("mousemove",(e)=>{

    const spark = document.createElement("div");
    spark.classList.add("spark");
    spark.innerHTML = "✨";

    spark.style.left = e.pageX + "px";
    spark.style.top = e.pageY + "px";

    document.body.appendChild(spark);

    setTimeout(()=>spark.remove(),1500);
});

/* ESTRELLA FUGAZ */

function shootingStar(){

    const star = document.createElement("div");

    star.style.position = "fixed";
    star.style.width = "2px";
    star.style.height = "120px";
    star.style.background = "linear-gradient(white,transparent)";
    star.style.left = Math.random()*window.innerWidth + "px";
    star.style.top = Math.random()*200 + "px";
    star.style.transform = "rotate(45deg)";
    star.style.zIndex = "100";

    document.body.appendChild(star);

    star.animate(
        [
            {transform:"translate(0,0) rotate(45deg)"},
            {transform:"translate(-500px,500px) rotate(45deg)"}
        ],
        {duration:1500}
    );

    setTimeout(()=>star.remove(),1500);
}

setInterval(shootingStar,6000);

/* FINAL*/

const ending = document.querySelector(".ending");

ending.style.opacity = "0";
ending.style.transition = "2s";

window.addEventListener("scroll",()=>{

    const trigger =
    ending.getBoundingClientRect().top;

    if(trigger < window.innerHeight - 150){

        ending.style.opacity = "1";
    }
});
const memoryPhotos = document.querySelectorAll(".memory-photo");

function showMemories(){

    memoryPhotos.forEach(img => {

        const rect = img.getBoundingClientRect();

        if(rect.top < window.innerHeight - 120){
            img.classList.add("show");
        }

    });
}

window.addEventListener("scroll", showMemories);
showMemories();

window.addEventListener("load", () => {
    memoryPhotos.forEach((img, i) => {
        setTimeout(() => {
            img.classList.add("show");
        }, i * 400);
    });
});