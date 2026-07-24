/* ==========================================================
   NAIKFX v3.0 PRO
   particles.js
   Interactive Particle Engine
========================================================== */

"use strict";

const canvas = document.createElement("canvas");
canvas.id = "particlesCanvas";

Object.assign(canvas.style,{
    position:"fixed",
    top:"0",
    left:"0",
    width:"100%",
    height:"100%",
    zIndex:"-1",
    pointerEvents:"none"
});

document.body.prepend(canvas);

const ctx = canvas.getContext("2d");

let width,height;

function resizeCanvas(){

    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;

}

resizeCanvas();

window.addEventListener("resize",resizeCanvas);

/* ========================================= */

const mouse={

    x:null,
    y:null,
    radius:150

};

window.addEventListener("mousemove",e=>{

    mouse.x=e.clientX;
    mouse.y=e.clientY;

});

/* ========================================= */

class Particle{

    constructor(){

        this.reset();

    }

    reset(){

        this.x=Math.random()*width;
        this.y=Math.random()*height;

        this.size=Math.random()*3+1;

        this.speedX=(Math.random()-0.5)*1.2;
        this.speedY=(Math.random()-0.5)*1.2;

        this.opacity=Math.random()*0.6+0.3;

    }

    update(){

        this.x+=this.speedX;
        this.y+=this.speedY;

        if(this.x<0||this.x>width)
            this.speedX*=-1;

        if(this.y<0||this.y>height)
            this.speedY*=-1;

        if(mouse.x){

            const dx=this.x-mouse.x;
            const dy=this.y-mouse.y;

            const distance=Math.sqrt(dx*dx+dy*dy);

            if(distance<mouse.radius){

                this.x+=dx/15;
                this.y+=dy/15;

            }

        }

    }

    draw(){

        ctx.beginPath();

        ctx.arc(

            this.x,
            this.y,
            this.size,
            0,
            Math.PI*2

        );

        ctx.fillStyle=

        "rgba(0,217,255,"+

        this.opacity+")";

        ctx.fill();

    }

}

/* ========================================= */

const particles=[];

const PARTICLE_COUNT=

window.innerWidth<768

?45

:110;

for(let i=0;i<PARTICLE_COUNT;i++){

    particles.push(

        new Particle()

    );

}

/* ========================================= */

function connectParticles(){

    for(let a=0;a<particles.length;a++){

        for(let b=a;b<particles.length;b++){

            const dx=

            particles[a].x-

            particles[b].x;

            const dy=

            particles[a].y-

            particles[b].y;

            const distance=

            dx*dx+dy*dy;

            if(distance<12000){

                ctx.beginPath();

                ctx.strokeStyle=

                "rgba(0,217,255,"+

                (1-distance/12000)*0.18+

                ")";

                ctx.lineWidth=1;

                ctx.moveTo(

                    particles[a].x,

                    particles[a].y

                );

                ctx.lineTo(

                    particles[b].x,

                    particles[b].y

                );

                ctx.stroke();

            }

        }

    }

}

/* ========================================= */

function animate(){

    ctx.clearRect(

        0,

        0,

        width,

        height

    );

    particles.forEach(p=>{

        p.update();

        p.draw();

    });

    connectParticles();

    requestAnimationFrame(

        animate

    );

}

animate();

/* ========================================= */

console.log(

"Particle Engine Loaded"

);

