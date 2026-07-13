<!-- JAVASCRIPT -->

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
<script>
  <div id="nav-widget">

    <button id="goTop" title="Go to Top">
        ↑
    </button>

    <button id="refreshPage" title="Refresh">
        ⟳
    </button>

    <button id="goBottom" title="Go to Bottom">
        ↓
    </button>

const topBtn = document.getElementById("goTop");
const bottomBtn = document.getElementById("goBottom");
const refreshBtn = document.getElementById("refreshPage");

function updateButtons(){

    const scrollTop = window.scrollY;

    const maxScroll =
    document.documentElement.scrollHeight - window.innerHeight;

    topBtn.style.display =
        scrollTop > 200 ? "block" : "none";

    bottomBtn.style.display =
        scrollTop < maxScroll - 200 ? "block" : "none";

}

window.addEventListener("scroll", updateButtons);
window.addEventListener("load", updateButtons);

topBtn.onclick = () =>
    window.scrollTo({
        top:0,
        behavior:"smooth"
    });

bottomBtn.onclick = () =>
    window.scrollTo({
        top:document.documentElement.scrollHeight,
        behavior:"smooth"
    });

refreshBtn.onclick = () =>
    location.reload();

</div>
</script>
      
