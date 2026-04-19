/* LOCOMOTIVE SCROLL */

const scroll = new LocomotiveScroll({
el: document.querySelector("#main"),
smooth:true
});

/* GSAP CONNECTION */

gsap.registerPlugin(ScrollTrigger);

scroll.on("scroll", ScrollTrigger.update);

ScrollTrigger.scrollerProxy("#main",{
scrollTop(value){
return arguments.length
? scroll.scrollTo(value,0,0)
: scroll.scroll.instance.scroll.y;
},
getBoundingClientRect(){
return {
top:0,
left:0,
width:window.innerWidth,
height:window.innerHeight
};
}
});

ScrollTrigger.addEventListener("refresh",()=>scroll.update());
ScrollTrigger.refresh();


/* VIDEO PLAY CONTROL */

const videos=document.querySelectorAll(".animalVideo");

videos.forEach(video=>{

ScrollTrigger.create({
trigger:video,
scroller:"#main",
start:"top center",

onEnter:()=>video.play(),
onEnterBack:()=>video.play(),
onLeave:()=>video.pause(),
onLeaveBack:()=>video.pause()

});

});

/* BACKGROUND MUSIC */

/* ======================
BACKGROUND MUSIC
====================== */

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

let started = false;

function startMusic(){
    if(!started){
        music.volume = 0.4;
        music.play().catch(()=>{});
        started = true;
    }
}

