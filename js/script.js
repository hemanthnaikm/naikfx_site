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

    showToast("Copied Successfully ✅");

}



// ==========================================
// TOAST
// ==========================================

function showToast(message){

    const toast=document.getElementById("toast");

    if(!toast) return;

    toast.innerHTML=message;

    toast.classList.add("show");

    clearTimeout(window.toastTimer);

    window.toastTimer=setTimeout(()=>{

        toast.classList.remove("show");

    },2000);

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
