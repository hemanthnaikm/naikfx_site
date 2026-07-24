const particleContainer = document.querySelector(".particles");

if (particleContainer) {

    for (let i = 0; i < 60; i++) {

        const p = document.createElement("span");

        p.className = "particle";

        p.style.left = Math.random() * 100 + "%";

        p.style.animationDelay = Math.random() * 10 + "s";

        p.style.animationDuration = 8 + Math.random() * 12 + "s";

        p.style.width = (2 + Math.random() * 4) + "px";

        p.style.height = p.style.width;

        particleContainer.appendChild(p);

    }

}
const glow = document.getElementById("cursorGlow");

document.addEventListener("mousemove",(e)=>{

if(!glow) return;

glow.style.left=e.clientX+"px";

glow.style.top=e.clientY+"px";

});

document.querySelectorAll(".gaming-btn,.gaming-copy").forEach(btn=>{

btn.addEventListener("click",function(e){

const circle=document.createElement("span");

circle.className="ripple";

const size=Math.max(this.clientWidth,this.clientHeight);

circle.style.width=size+"px";

circle.style.height=size+"px";

circle.style.left=e.offsetX-size/2+"px";

circle.style.top=e.offsetY-size/2+"px";

this.appendChild(circle);

setTimeout(()=>circle.remove(),600);

});

});

window.addEventListener("load",()=>{

setTimeout(()=>{

const loader=document.getElementById("loader");

loader.style.opacity="0";

setTimeout(()=>{

loader.remove();

},600);

},1800);

});
