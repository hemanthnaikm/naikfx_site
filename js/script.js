

<script>

function searchTemplates() {

    let input =
    document.getElementById("searchBar")
    .value
    .toLowerCase();

    let cards =
    document.querySelectorAll(".template-card");

    cards.forEach(card => {

        let name =
        card.dataset.name.toLowerCase();

        let category =
        card.dataset.category.toLowerCase();

        if (
            name.includes(input) ||
            category.includes(input)
        ) {

            card.style.display = "block";

        }

        else {

            card.style.display = "none";

        }

    });

}
</script>

</div>



<div id="insta-popup">

    <img src="image/profilepic.jpeg"
         alt="NAIKFX_">

    <h2>

        <a href="https://instagram.com/naikfx_"
           target="_blank">

           NAIKFX_

        </a>

    </h2>

    <p>
    Follow For More Premium Edits ✨
    </p>

</div>


<style>

/* POPUP BOX */

#insta-popup{

    position:fixed;

    top:50%;

    left:50%;

    transform:translate(-50%,-50%) scale(0.8);

    background:rgba(21,21,21,0.95);

    backdrop-filter:blur(15px);

    padding:28px;

    border-radius:28px;

    text-align:center;

    z-index:9999;

    width:320px;

    box-shadow:
    0 0 40px rgba(0,0,0,0.7);

    border:
    1px solid rgba(255,255,255,0.08);

    opacity:0;

    visibility:hidden;

    transition:
    opacity 0.4s ease,
    transform 0.4s ease;
}

/* SHOW POPUP */

#insta-popup.show{

    opacity:1;

    visibility:visible;

    transform:
    translate(-50%,-50%)
    scale(1);
}

/* PROFILE IMAGE */

#insta-popup img{

    width:115px;

    height:115px;

    border-radius:50%;

    object-fit:cover;

    border:4px solid #ff2d75;

    margin-bottom:18px;

    box-shadow:
    0 0 20px rgba(255,45,117,0.5);
}

/* USERNAME */

#insta-popup h2{

    margin-bottom:10px;

    font-size:30px;
}

#insta-popup h2 a{

    color:white;

    text-decoration:none;

    transition:0.3s;
}

#insta-popup h2 a:hover{

    color:#ff2d75;
}

/* DESCRIPTION */

#insta-popup p{

    color:#cfcfcf;

    font-size:15px;

    line-height:1.5;
}

/* MOBILE */

@media(max-width:600px){

    #insta-popup{

        width:90%;

        padding:22px;
    }

    #insta-popup h2{

        font-size:24px;
    }

}

</style>


<script>

/* PROFESSIONAL SESSION POPUP */

document.addEventListener(
"DOMContentLoaded",
function(){

/* SHOW ONLY ONCE PER TAB SESSION */

if(sessionStorage.getItem(
"naikfx_popup_shown"
)){

return;

}

/* GET POPUP */

const popup =
document.getElementById(
"insta-popup"
);

/* SHOW SMOOTHLY */

setTimeout(() => {

popup.classList.add(
"show"
);

}, 400);


/* HIDE AFTER 3 SECONDS */

setTimeout(() => {

popup.classList.remove(
"show"
);

}, 3400);


/* SAVE SESSION */

sessionStorage.setItem(
"naikfx_popup_shown",
"true"
);

});

</script>
      
<!-- FOOTER -->
<footer>

    © 2026 NAIKFX_

    <br><br>

    Follow :
    
    <a href="https://instagram.com/naikfx_"
       target="_blank">

       naikfx_

    </a>

</footer>


<style>

footer{

    margin-top:50px;

    text-align:center;

    padding:25px;

    background:#151515;

    border-radius:18px;

    color:#aaa;

    font-size:16px;
}

footer a{

    color:#ff2d75;

    text-decoration:none;

    font-weight:bold;
}


#toast.show{

    opacity:1;

    visibility:visible;

    transform:translateX(-50%) translateY(0);

}

</style>

<!-- Start of OpenWidget (www.openwidget.com) code -->
<script>
  window.__ow = window.__ow || {};
  window.__ow.organizationId = "888cbfb1-23ce-4a7c-ba4b-9c423df3827b";
  window.__ow.integration_name = "manual_settings";
  window.__ow.product_name = "openwidget";   
  ;(function(n,t,c){function i(n){return e._h?e._h.apply(null,n):e._q.push(n)}var e={_q:[],_h:null,_v:"2.0",on:function(){i(["on",c.call(arguments)])},once:function(){i(["once",c.call(arguments)])},off:function(){i(["off",c.call(arguments)])},get:function(){if(!e._h)throw new Error("[OpenWidget] You can't use getters before load.");return i(["get",c.call(arguments)])},call:function(){i(["call",c.call(arguments)])},init:function(){var n=t.createElement("script");n.async=!0,n.type="text/javascript",n.src="https://cdn.openwidget.com/openwidget.js",t.head.appendChild(n)}};!n.__ow.asyncInit&&e.init(),n.OpenWidget=n.OpenWidget||e}(window,document,[].slice))
</script>
<noscript>You need to <a href="https://www.openwidget.com/enable-javascript" rel="noopener nofollow">enable JavaScript</a> to use the communication tool powered by <a href="https://www.openwidget.com/" rel="noopener nofollow" target="_blank">OpenWidget</a></noscript>
<!-- End of OpenWidget code -->



</div>
      <div id="nav-widget">

    <button id="goTop">
        ↑
    </button>

    <button id="refreshPage">
        ⟳
    </button>

    <button id="goBottom">
        ↓
    </button>

</div>

<div id="toast"></div>
      

<script>

async function copyPrompt(button){

    let text =
    button.getAttribute("data-text")

    try{

        await navigator.clipboard.writeText(text)

    }catch(err){

        let textarea =
        document.createElement("textarea")

        textarea.value = text

        document.body.appendChild(textarea)

        textarea.select()

        document.execCommand("copy")

        document.body.removeChild(textarea)

    }

    /* SHOW TOAST */

    let toast =
    document.getElementById("toast")

    toast.classList.add("show")

    setTimeout(()=>{

        toast.classList.remove("show")

    },2000)

}

    

<style>

/* COPY BUTTON */

.copy-btn{

    background:none;

    border:none;

    color:#00bfff;

    font-size:18px;

    font-weight:bold;

    cursor:pointer;

    transition:0.3s;
}

.copy-btn:hover{

    color:white;
}

/* TOAST */

#toast{

    position:fixed;

    top:30px;
    left:45%;

    background:#111;

    color:white;

    padding:15px 25px;

    border-radius:12px;

    border:1px solid cyan;

    box-shadow:0 0 20px rgba(0,255,255,0.3);

    font-size:16px;

    font-weight:bold;

    opacity:0;

    visibility:hidden;

    transform:translateY(-20px);

    transition:0.4s ease;

    z-index:999999;
}

/* SHOW TOAST */

#toast.show{

    opacity:1;

    visibility:visible;

    transform:translateY(0);
}

</style>
