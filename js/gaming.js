/* ==========================================================
   NAIKFX v3.0 PRO
   gaming.js
   PART 1
   Loader • Cursor Glow • Scroll Progress • Navbar
   Mobile Menu • Reveal • Toast
==========================================================*/

"use strict";

/* ==========================================================
   SELECTORS
==========================================================*/

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

/* ==========================================================
   LOADER
==========================================================*/

window.addEventListener("load", () => {

    const loader = $("#loader");

    if (!loader) return;

    setTimeout(() => {

        loader.style.opacity = "0";
        loader.style.visibility = "hidden";

        setTimeout(() => {

            loader.remove();

        }, 700);

    }, 1800);

});

/* ==========================================================
   CURSOR GLOW
==========================================================*/

const cursorGlow = $("#cursorGlow");

if (cursorGlow) {

    document.addEventListener("mousemove", (e) => {

        cursorGlow.style.left = e.clientX + "px";
        cursorGlow.style.top = e.clientY + "px";

    });

}

/* ==========================================================
   SCROLL PROGRESS
==========================================================*/

const progressBar = $("#scrollProgress");

function updateProgressBar() {

    if (!progressBar) return;

    const scrollTop =
        window.scrollY;

    const documentHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

    const percent =
        (scrollTop / documentHeight) * 100;

    progressBar.style.width =
        percent + "%";

}

window.addEventListener(
    "scroll",
    updateProgressBar
);

/* ==========================================================
   STICKY NAVBAR EFFECT
==========================================================*/

const navbar =
    $(".topbar");

window.addEventListener("scroll", () => {

    if (!navbar) return;

    if (window.scrollY > 60) {

        navbar.style.background =
            "rgba(8,12,24,.94)";

        navbar.style.backdropFilter =
            "blur(22px)";

        navbar.style.boxShadow =
            "0 12px 35px rgba(0,0,0,.45)";

    } else {

        navbar.style.background =
            "rgba(15,20,35,.72)";

        navbar.style.boxShadow = "";

    }

});

/* ==========================================================
   MOBILE MENU
==========================================================*/

const menuButton =
    $("#menuButton");

const mobileMenu =
    $("#mobileMenu");

if (menuButton && mobileMenu) {

    menuButton.addEventListener("click", () => {

        mobileMenu.classList.toggle("active");

        if (mobileMenu.classList.contains("active")) {

            mobileMenu.style.display = "flex";

        } else {

            mobileMenu.style.display = "none";

        }

    });

}

/* ==========================================================
   CLOSE MOBILE MENU AFTER CLICK
==========================================================*/

$$("#mobileMenu a").forEach((item) => {

    item.addEventListener("click", () => {

        if (!mobileMenu) return;

        mobileMenu.classList.remove("active");
        mobileMenu.style.display = "none";

    });

});

/* ==========================================================
   SCROLL REVEAL
==========================================================*/

const revealItems =
    $$(".reveal");

const revealObserver =
new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.classList.add("fade-up");

            revealObserver.unobserve(entry.target);

        }

    });

}, {

    threshold: 0.15

});

revealItems.forEach((item) => {

    revealObserver.observe(item);

});

/* ==========================================================
   TOAST
==========================================================*/

const toast =
    $("#toast");

function showToast(message = "Done Successfully") {

    if (!toast) return;

    toast.innerHTML = message;

    toast.style.display = "block";

    toast.style.opacity = "1";

    toast.style.transform =
        "translateY(0)";

    clearTimeout(window.toastTimer);

    window.toastTimer =
        setTimeout(() => {

            toast.style.opacity = "0";

            toast.style.transform =
                "translateY(-20px)";

            setTimeout(() => {

                toast.style.display = "none";

            }, 350);

        }, 2500);

}

/* ==========================================================
   SMOOTH SCROLL
==========================================================*/

$$('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function (e) {

        const target =
            document.querySelector(
                this.getAttribute("href")
            );

        if (!target) return;

        e.preventDefault();

        target.scrollIntoView({

            behavior: "smooth",
            block: "start"

        });

    });

});

/* ==========================================================
   ACTIVE NAV LINK
==========================================================*/

const sections =
    $$("section[id]");

const navLinks =
    $$(".desktop-nav a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const top =
            section.offsetTop - 120;

        if (window.scrollY >= top) {

            current =
                section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") ===
            "#" + current
        ) {

            link.classList.add("active");

        }

    });

});

/* ==========================================================
   PRELOAD IMAGES
==========================================================*/

window.addEventListener("load", () => {

    $$("img").forEach(img => {

        const preload =
            new Image();

        preload.src =
            img.src;

    });

});

/* ==========================================================
   CONSOLE BRANDING
==========================================================*/

console.clear();

console.log(

"%c NAIKFX v3.0 PRO",

"color:#00D9FF;font-size:22px;font-weight:bold;"

);

console.log(

"%cThe Editing Universe",

"color:#8B5CFF;font-size:14px;"

);

console.log(

"%cDeveloped with ❤️ by NAIKFX",

"color:#00FF99;font-size:13px;"

);

/* ==========================================================
   PART 1 COMPLETE
==========================================================*/

/* ==========================================================
   NAIKFX v3.0 PRO
   gaming.js
   PART 2
   Search • Categories • Favorites • Local Storage
==========================================================*/

"use strict";

/* ==========================================================
   SELECTORS
==========================================================*/

const searchInput =
document.querySelector("#searchInput");

const searchButton =
document.querySelector("#searchButton");

const resultCount =
document.querySelector("#searchResultCount");

const categoryButtons =
document.querySelectorAll(".category");

const templateCards =
document.querySelectorAll(".template-card");

const favoriteButtons =
document.querySelectorAll(".favorite-btn");

/* ==========================================================
   SEARCH FUNCTION
==========================================================*/

function filterTemplates(){

const keyword =
searchInput.value
.toLowerCase()
.trim();

let visible = 0;

templateCards.forEach(card=>{

const title =
card.querySelector("h3")
?.textContent
.toLowerCase() || "";

const desc =
card.querySelector("p")
?.textContent
.toLowerCase() || "";

const tags =
card.dataset.tags || "";

if(

title.includes(keyword) ||

desc.includes(keyword) ||

tags.includes(keyword)

){

card.style.display="block";

visible++;

}else{

card.style.display="none";

}

});

if(resultCount){

resultCount.innerHTML=

visible +

" Template(s) Found";

}

}

if(searchInput){

searchInput.addEventListener(

"input",

filterTemplates

);

}

if(searchButton){

searchButton.addEventListener(

"click",

filterTemplates

);

}

/* ==========================================================
   CATEGORY FILTER
==========================================================*/

categoryButtons.forEach(btn=>{

btn.addEventListener("click",()=>{

categoryButtons.forEach(b=>{

b.classList.remove("active");

});

btn.classList.add("active");

const category =
btn.dataset.category;

let visible=0;

templateCards.forEach(card=>{

if(

category==="all"

||

card.dataset.category===category

){

card.style.display="block";

visible++;

}else{

card.style.display="none";

}

});

if(resultCount){

resultCount.innerHTML=

visible +

" Template(s) Found";

}

});

});

/* ==========================================================
   CLEAR SEARCH
==========================================================*/

function clearSearch(){

if(!searchInput)return;

searchInput.value="";

filterTemplates();

}

window.clearSearch=
clearSearch;

/* ==========================================================
   FAVORITES
==========================================================*/

let favorites=

JSON.parse(

localStorage.getItem("naikfxFavorites")

)||[];

favoriteButtons.forEach(button=>{

const id=

button.dataset.id;

if(

favorites.includes(id)

){

button.classList.add("active");

button.innerHTML="❤️";

}

button.addEventListener("click",()=>{

if(

favorites.includes(id)

){

favorites=

favorites.filter(

item=>item!==id

);

button.classList.remove("active");

button.innerHTML="🤍";

showToast(

"Removed from Favorites"

);

}else{

favorites.push(id);

button.classList.add("active");

button.innerHTML="❤️";

showToast(

"Added to Favorites"

);

}

localStorage.setItem(

"naikfxFavorites",

JSON.stringify(favorites)

);

});

});

/* ==========================================================
   SHOW FAVORITES ONLY
==========================================================*/

function showFavorites(){

templateCards.forEach(card=>{

const favBtn=

card.querySelector(".favorite-btn");

const id=

favBtn.dataset.id;

if(

favorites.includes(id)

){

card.style.display="block";

}else{

card.style.display="none";

}

});

}

window.showFavorites=
showFavorites;

/* ==========================================================
   RESET FILTERS
==========================================================*/

function resetFilters(){

if(searchInput){

searchInput.value="";

}

categoryButtons.forEach(btn=>{

btn.classList.remove("active");

});

if(categoryButtons.length){

categoryButtons[0]

.classList.add("active");

}

templateCards.forEach(card=>{

card.style.display="block";

});

if(resultCount){

resultCount.innerHTML=

templateCards.length+

" Templates";

}

}

window.resetFilters=
resetFilters;

/* ==========================================================
   SORTING
==========================================================*/

function sortTemplates(type){

const container=

document.querySelector(".template-grid");

if(!container)return;

const cards=

Array.from(templateCards);

cards.sort((a,b)=>{

const ta=

a.querySelector("h3")

.textContent;

const tb=

b.querySelector("h3")

.textContent;

if(type==="az"){

return ta.localeCompare(tb);

}

if(type==="za"){

return tb.localeCompare(ta);

}

return 0;

});

cards.forEach(card=>{

container.appendChild(card);

});

showToast(

"Templates Sorted"

);

}

window.sortTemplates=
sortTemplates;

/* ==========================================================
   SEARCH SHORTCUT
==========================================================*/

document.addEventListener(

"keydown",

e=>{

if(

e.ctrlKey &&

e.key==="k"

){

e.preventDefault();

searchInput.focus();

}

});

/* ==========================================================
   SAVE LAST SEARCH
==========================================================*/

if(searchInput){

const lastSearch=

localStorage.getItem(

"naikfxLastSearch"

);

if(lastSearch){

searchInput.value=

lastSearch;

filterTemplates();

}

searchInput.addEventListener(

"input",

()=>{

localStorage.setItem(

"naikfxLastSearch",

searchInput.value

);

}

);

}

/* ==========================================================
   RECENT TEMPLATE
==========================================================*/

templateCards.forEach(card=>{

card.addEventListener(

"click",

()=>{

const title=

card.querySelector("h3")

.textContent;

localStorage.setItem(

"recentTemplate",

title

);

}

);

});

/* ==========================================================
   PART 2 COMPLETE
==========================================================*/


/* ==========================================================
   NAIKFX v3.0 PRO
   gaming.js
   PART 3
   Random Template • Copy • Share • Lightbox • FAQ
==========================================================*/

"use strict";

/* ==========================================================
   RANDOM TEMPLATE
==========================================================*/

const randomButton =
document.querySelector("#randomTemplateBtn");

if (randomButton) {

randomButton.addEventListener("click", () => {

const cards =
Array.from(document.querySelectorAll(".template-card"));

if (!cards.length) return;

const random =
cards[Math.floor(Math.random() * cards.length)];

random.scrollIntoView({

behavior: "smooth",
block: "center"

});

random.classList.add("hover-glow");

setTimeout(() => {

random.classList.remove("hover-glow");

}, 2500);

const title =
random.querySelector("h3")?.textContent || "Template";

showToast("🎲 " + title);

});

}

/* ==========================================================
   COPY TEXT
==========================================================*/

async function copyText(text, button){

try{

await navigator.clipboard.writeText(text);

if(button){

const old =
button.innerHTML;

button.innerHTML =
"✔ Copied";

button.disabled = true;

setTimeout(()=>{

button.innerHTML = old;

button.disabled = false;

},2000);

}

showToast("Copied Successfully");

}catch{

showToast("Clipboard Permission Denied");

}

}

window.copyText = copyText;

/* ==========================================================
   COPY PROMPT
==========================================================*/

document.querySelectorAll(".copy-prompt")
.forEach(button=>{

button.addEventListener("click",()=>{

const prompt =

button.dataset.prompt ||

button.closest(".template-card")

.querySelector(".prompt")

?.textContent ||

"";

copyText(prompt,button);

});

});

/* ==========================================================
   COPY TITLE
==========================================================*/

document.querySelectorAll(".copy-title")
.forEach(button=>{

button.addEventListener("click",()=>{

const title =

button.dataset.title ||

button.closest(".template-card")

.querySelector("h3")

.textContent;

copyText(title,button);

});

});

/* ==========================================================
   SHARE MODAL
==========================================================*/

const shareModal =
document.querySelector("#shareModal");

const closeShare =
document.querySelector("#closeShare");

document.querySelectorAll(".share-open")
.forEach(button=>{

button.addEventListener("click",()=>{

if(shareModal){

shareModal.style.display="flex";

}

});

});

if(closeShare){

closeShare.onclick=()=>{

shareModal.style.display="none";

};

}

window.onclick=(e)=>{

if(e.target===shareModal){

shareModal.style.display="none";

}

};

/* ==========================================================
   SHARE BUTTONS
==========================================================*/

const pageURL =
window.location.href;

const shareText =
"Check out this awesome template on NAIKFX!";

document.querySelector(".whatsapp")
?.addEventListener("click",()=>{

window.open(

`https://wa.me/?text=${encodeURIComponent(shareText+" "+pageURL)}`,

"_blank"

);

});

document.querySelector(".telegram")
?.addEventListener("click",()=>{

window.open(

`https://t.me/share/url?url=${encodeURIComponent(pageURL)}&text=${encodeURIComponent(shareText)}`,

"_blank"

);

});

document.querySelector(".instagram")
?.addEventListener("click",()=>{

showToast("Instagram doesn't support direct sharing. Link copied.");

copyText(pageURL);

});

document.querySelector(".copy")
?.addEventListener("click",()=>{

copyText(pageURL);

});

/* ==========================================================
   IMAGE LIGHTBOX
==========================================================*/

const lightbox =
document.querySelector("#lightbox");

const lightboxImage =
document.querySelector("#lightboxImage");

const closeLightbox =
document.querySelector("#closeLightbox");

document.querySelectorAll(".media-box img")
.forEach(img=>{

img.addEventListener("click",()=>{

if(!lightbox)return;

lightbox.style.display="flex";

lightboxImage.src=img.src;

});

});

if(closeLightbox){

closeLightbox.onclick=()=>{

lightbox.style.display="none";

};

}

lightbox?.addEventListener("click",e=>{

if(e.target===lightbox){

lightbox.style.display="none";

}

});

/* ==========================================================
   FAQ ACCORDION
==========================================================*/

document.querySelectorAll(".faq-item")
.forEach(item=>{

const question =
item.querySelector(".faq-question");

const answer =
item.querySelector(".faq-answer");

question.addEventListener("click",()=>{

const opened =
answer.style.display==="block";

document.querySelectorAll(".faq-answer")
.forEach(a=>{

a.style.display="none";

});

if(!opened){

answer.style.display="block";

}

});

});

/* ==========================================================
   ESC CLOSE
==========================================================*/

document.addEventListener("keydown",e=>{

if(e.key==="Escape"){

if(shareModal){

shareModal.style.display="none";

}

if(lightbox){

lightbox.style.display="none";

}

}

});

/* ==========================================================
   DOUBLE CLICK TO TOP
==========================================================*/

document.addEventListener("dblclick",()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

});

/* ==========================================================
   PART 3 COMPLETE
==========================================================*/

/* ==========================================================
   NAIKFX v3.0 PRO
   gaming.js
   PART 4
   PWA • Offline • Shortcuts • Floating Buttons
==========================================================*/

"use strict";

/* ==========================================================
   PWA INSTALL
==========================================================*/

let deferredPrompt = null;

const installBanner =
document.querySelector("#installBanner");

const installButton =
document.querySelector("#installAppBtn");

const dismissButton =
document.querySelector("#dismissInstall");

window.addEventListener(
"beforeinstallprompt",
(event)=>{

event.preventDefault();

deferredPrompt = event;

if(installBanner){

installBanner.classList.remove("hidden");

}

});

if(installButton){

installButton.addEventListener("click",async()=>{

if(!deferredPrompt)return;

deferredPrompt.prompt();

const result =
await deferredPrompt.userChoice;

if(result.outcome==="accepted"){

showToast("NAIKFX Installed Successfully");

}else{

showToast("Installation Cancelled");

}

deferredPrompt=null;

installBanner?.classList.add("hidden");

});

}

dismissButton?.addEventListener("click",()=>{

installBanner?.classList.add("hidden");

});

/* ==========================================================
   OFFLINE DETECTION
==========================================================*/

const offlineBanner =
document.querySelector("#offlineBanner");

function updateNetworkStatus(){

if(!offlineBanner)return;

if(navigator.onLine){

offlineBanner.style.display="none";

showToast("🌐 Back Online");

}else{

offlineBanner.style.display="block";

showToast("📶 You are Offline");

}

}

window.addEventListener("online",updateNetworkStatus);

window.addEventListener("offline",updateNetworkStatus);

updateNetworkStatus();

/* ==========================================================
   SCROLL TO TOP BUTTON
==========================================================*/

const scrollTopButton =
document.querySelector("#scrollTop");

window.addEventListener("scroll",()=>{

if(!scrollTopButton)return;

if(window.scrollY>400){

scrollTopButton.style.display="flex";

}else{

scrollTopButton.style.display="none";

}

});

scrollTopButton?.addEventListener("click",()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

});

/* ==========================================================
   FLOATING ACTION BUTTONS
==========================================================*/

document.querySelectorAll(".floating-buttons button")

.forEach(button=>{

button.addEventListener("mouseenter",()=>{

button.style.transform="scale(1.1)";

});

button.addEventListener("mouseleave",()=>{

button.style.transform="scale(1)";

});

});

/* ==========================================================
   KEYBOARD SHORTCUTS
==========================================================*/

const shortcutHelp =
document.querySelector("#shortcutHelp");

const closeShortcut =
document.querySelector("#closeShortcut");

document.addEventListener("keydown",(e)=>{

if(e.key==="?"){

shortcutHelp.style.display="flex";

}

if(e.key==="Home"){

window.scrollTo({

top:0,

behavior:"smooth"

});

}

if(e.key==="End"){

window.scrollTo({

top:document.body.scrollHeight,

behavior:"smooth"

});

}

if(e.key==="Escape"){

shortcutHelp.style.display="none";

}

});

closeShortcut?.addEventListener("click",()=>{

shortcutHelp.style.display="none";

});

/* ==========================================================
   PAGE VISIBILITY
==========================================================*/

document.addEventListener(

"visibilitychange",

()=>{

if(document.hidden){

console.log("User Left NAIKFX");

}else{

console.log("Welcome Back");

}

});

/* ==========================================================
   COPY WEBSITE URL
==========================================================*/

const copyWebsite =
document.querySelector("#copyWebsite");

copyWebsite?.addEventListener("click",()=>{

copyText(window.location.href);

});

/* ==========================================================
   QUICK SHARE
==========================================================*/

const quickShare =
document.querySelector("#quickShare");

quickShare?.addEventListener("click",async()=>{

if(navigator.share){

try{

await navigator.share({

title:"NAIKFX",

text:"Premium Editing Templates",

url:window.location.href

});

showToast("Thanks for Sharing!");

}catch{

showToast("Share Cancelled");

}

}else{

copyText(window.location.href);

showToast("Link Copied");

}

});

/* ==========================================================
   SCROLL DIRECTION
==========================================================*/

let lastScroll = 0;

window.addEventListener("scroll",()=>{

const current = window.scrollY;

const nav = document.querySelector(".topbar");

if(!nav)return;

if(current>lastScroll && current>120){

nav.style.transform="translateY(-120%)";

}else{

nav.style.transform="translateY(0)";

}

lastScroll=current;

});

/* ==========================================================
   PERFORMANCE FPS CHECK
==========================================================*/

let lastFrame = performance.now();

let frameCount = 0;

function fpsCounter(now){

frameCount++;

if(now-lastFrame>=1000){

console.log(

"FPS :",

frameCount

);

frameCount=0;

lastFrame=now;

}

requestAnimationFrame(fpsCounter);

}

requestAnimationFrame(fpsCounter);

/* ==========================================================
   PART 4 COMPLETE
==========================================================*/

/* ==========================================================
   NAIKFX v3.0 PRO
   gaming.js
   PART 5
   Particles • Lazy Loading • Performance • Easter Eggs
   Initialization • Production Ready
==========================================================*/

"use strict";

/* ==========================================================
   PARTICLE GENERATOR
==========================================================*/

const particleContainer =
document.querySelector("#particleContainer");

function createParticle(){

if(!particleContainer) return;

const particle =
document.createElement("span");

particle.className="particle";

particle.style.left=
Math.random()*100+"%";

const size=
Math.random()*6+2;

particle.style.width=
size+"px";

particle.style.height=
size+"px";

particle.style.animationDuration=
(Math.random()*8+6)+"s";

particle.style.opacity=
Math.random();

particleContainer.appendChild(particle);

setTimeout(()=>{

particle.remove();

},14000);

}

setInterval(createParticle,250);

/* ==========================================================
   LAZY LOADING
==========================================================*/

const lazyMedia=
document.querySelectorAll("img[data-src],video[data-src]");

const lazyObserver=
new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

const media=
entry.target;

media.src=
media.dataset.src;

media.removeAttribute("data-src");

lazyObserver.unobserve(media);

}

});

});

lazyMedia.forEach(item=>{

lazyObserver.observe(item);

});

/* ==========================================================
   DEBOUNCE
==========================================================*/

function debounce(fn,delay){

let timer;

return(...args)=>{

clearTimeout(timer);

timer=setTimeout(()=>{

fn(...args);

},delay);

};

}

/* ==========================================================
   THROTTLE
==========================================================*/

function throttle(fn,limit){

let waiting=false;

return(...args)=>{

if(waiting) return;

fn(...args);

waiting=true;

setTimeout(()=>{

waiting=false;

},limit);

};

}

/* ==========================================================
   SCROLL REVEAL
==========================================================*/

const revealElements=
document.querySelectorAll(".fade-up,.reveal");

const revealAnimation=
new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},{

threshold:.15

});

revealElements.forEach(el=>{

revealAnimation.observe(el);

});

/* ==========================================================
   AUTO YEAR
==========================================================*/

const yearElement=
document.querySelector("#currentYear");

if(yearElement){

yearElement.textContent=

new Date().getFullYear();

}

/* ==========================================================
   VERSION
==========================================================*/

const versionInfo=
document.querySelector("#versionInfo");

if(versionInfo){

versionInfo.innerHTML=

"NAIKFX v3.0 PRO";

}

/* ==========================================================
   RANDOM QUOTES
==========================================================*/

const quotes=[

"Create Without Limits 🚀",

"Premium Editing Starts Here ✨",

"Every Pixel Matters 🎨",

"Think. Design. Inspire. 💎",

"NAIKFX - The Editing Universe"

];

function randomQuote(){

const q=

quotes[Math.floor(

Math.random()*quotes.length

)];

console.log(q);

}

randomQuote();

/* ==========================================================
   KONAMI CODE
==========================================================*/

const konami=[

"ArrowUp",

"ArrowUp",

"ArrowDown",

"ArrowDown",

"ArrowLeft",

"ArrowRight",

"ArrowLeft",

"ArrowRight",

"b",

"a"

];

let konamiIndex=0;

document.addEventListener("keydown",e=>{

if(e.key===konami[konamiIndex]){

konamiIndex++;

if(konamiIndex===konami.length){

showToast("🎉 Secret Mode Activated!");

document.body.classList.add("glow");

konamiIndex=0;

}

}else{

konamiIndex=0;

}

});

/* ==========================================================
   CLICK RIPPLE
==========================================================*/

document.addEventListener("click",e=>{

const ripple=

document.createElement("span");

ripple.className="ripple";

ripple.style.left=

e.pageX+"px";

ripple.style.top=

e.pageY+"px";

document.body.appendChild(ripple);

setTimeout(()=>{

ripple.remove();

},700);

});

/* ==========================================================
   ERROR HANDLER
==========================================================*/

window.onerror=function(

message,

source,

line,

column,

error

){

console.error(

"NAIKFX ERROR",

message,

line

);

return false;

};

/* ==========================================================
   PERFORMANCE LOG
==========================================================*/

window.addEventListener("load",()=>{

setTimeout(()=>{

const nav=

performance.getEntriesByType("navigation")[0];

if(nav){

console.log(

"Load Time:",

Math.round(

nav.loadEventEnd

),

"ms"

);

}

},500);

});

/* ==========================================================
   INIT
==========================================================*/

function init(){

console.log(

"NAIKFX v3.0 PRO Initialized"

);

updateProgressBar?.();

updateNetworkStatus?.();

filterTemplates?.();

}

document.addEventListener(

"DOMContentLoaded",

init

);

/* ==========================================================
   END
==========================================================*/

console.log(

"%cTHANK YOU FOR USING NAIKFX",

"color:#00D9FF;font-size:18px;font-weight:bold;"

);

console.log(

"%cThe Editing Universe",

"color:#8B5CFF;font-size:14px;"

);

if("serviceWorker" in navigator){

navigator.serviceWorker.register("/service-worker.js")

.then(reg=>{

console.log("Service Worker Registered");

reg.addEventListener("updatefound",()=>{

showToast("🚀 New Version Available");

});

})

.catch(console.error);

}



/* ==========================================================
   FILE COMPLETE
==========================================================*/


