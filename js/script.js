// ==========================================
// NAIKFX SCRIPT
// ==========================================

// SEARCH
function searchTemplates(){

    const input=document.getElementById("searchBar");

    if(!input) return;

    const value=input.value.toLowerCase().trim();

    const cards=document.querySelectorAll(".template-card");

    cards.forEach(card=>{

        const name=(card.dataset.name||"").toLowerCase();

        const category=(card.dataset.category||"").toLowerCase();

        const text=card.innerText.toLowerCase();

        if(
            name.includes(value) ||
            category.includes(value) ||
            text.includes(value)
        ){

            card.style.display="block";

        }else{

            card.style.display="none";

        }

    });

}


// ==========================================
// COPY PROMPT
// ==========================================

async function copyPrompt(button){

    const text=button.dataset.text;

    if(!text){

        showToast("Prompt not found ❌");

        return;

    }

    try{

        await navigator.clipboard.writeText(text);

    }catch(e){

        const textarea=document.createElement("textarea");

        textarea.value=text;

        document.body.appendChild(textarea);

        textarea.select();

        document.execCommand("copy");

        document.body.removeChild(textarea);

    }
    
    
   showToast();

}

<script>
document.querySelectorAll(".template-preview").forEach(frame => {
    const media = frame.querySelector(".template-media");

    if (!media) return;

    function updateRatio() {
        const width = media.videoWidth || media.naturalWidth;
        const height = media.videoHeight || media.naturalHeight;

        if (width && height) {
            frame.style.setProperty(
                "--media-ratio",
                `${width} / ${height}`
            );
        }
    }

    if (media.tagName === "VIDEO") {
        media.addEventListener("loadedmetadata", updateRatio);
    } else {
        media.addEventListener("load", updateRatio);
    }

    updateRatio();
});
</script>

// ==========================================
// TOAST
// ==========================================

function showToast(){

    const popup=document.getElementById("copy-popup");

    popup.classList.add("show");

    clearTimeout(window.copyTimer);

    window.copyTimer=setTimeout(()=>{

        popup.classList.remove("show");

    },1800);

}



// ==========================================
// AUTO PLAY VIDEOS
// ==========================================

document.addEventListener("DOMContentLoaded",()=>{

    document.querySelectorAll("video").forEach(video=>{

        video.muted=true;

        video.loop=true;

        video.playsInline=true;

        video.play().catch(()=>{});

    });

});




// ==========================================
// INSTAGRAM POPUP
// ==========================================

document.addEventListener("DOMContentLoaded",()=>{

    const popup=document.getElementById("insta-popup");

    if(!popup) return;

    if(sessionStorage.getItem("naikfx_popup")) return;

    setTimeout(()=>{

        popup.classList.add("show");

    },400);

    setTimeout(()=>{

        popup.classList.remove("show");

    },3400);

    sessionStorage.setItem("naikfx_popup","true");

});




// ==========================================
// GO TOP / GO BOTTOM / REFRESH
// ==========================================

document.addEventListener("DOMContentLoaded",()=>{

    const topBtn=document.getElementById("goTop");

    const bottomBtn=document.getElementById("goBottom");

    const refreshBtn=document.getElementById("refreshPage");

    if(!topBtn || !bottomBtn || !refreshBtn) return;

    function updateButtons(){

        const scrollTop=window.scrollY;

        const pageHeight=document.documentElement.scrollHeight-window.innerHeight;

        if(scrollTop>250){

            topBtn.style.display="flex";

        }else{

            topBtn.style.display="none";

        }

        if(scrollTop<pageHeight-250){

            bottomBtn.style.display="flex";

        }else{

            bottomBtn.style.display="none";

        }

    }

    updateButtons();

    window.addEventListener("scroll",updateButtons);

    topBtn.addEventListener("click",()=>{

        window.scrollTo({

            top:0,

            behavior:"smooth"

        });

    });

    bottomBtn.addEventListener("click",()=>{

        window.scrollTo({

            top:document.documentElement.scrollHeight,

            behavior:"smooth"

        });

    });

    refreshBtn.addEventListener("click",()=>{

        location.reload();

    });

});

async function copyPrompt(button){

    const text=button.dataset.text;

    try{

        await navigator.clipboard.writeText(text);

    }

    catch{

        const textarea=document.createElement("textarea");

        textarea.value=text;

        document.body.appendChild(textarea);

        textarea.select();

        document.execCommand("copy");

        textarea.remove();

    }

    button.innerHTML="✅ Copied Successfully";

    button.style.background="linear-gradient(90deg,#00c853,#00e676)";

    setTimeout(()=>{

        button.innerHTML="✨ Copy Prompt";

        button.style.background="linear-gradient(90deg,#5b86ff,#b04cff)";

    },2000);

}


document.querySelectorAll(".template-media").forEach(video=>{

    video.addEventListener("loadedmetadata",()=>{

        const ratio = video.videoWidth / video.videoHeight;

        if(ratio > 1){

            video.style.aspectRatio = "16/9";

        }else if(ratio < 1){

            video.style.aspectRatio = "9/16";

        }else{

            video.style.aspectRatio = "1/1";

        }

    });

});
