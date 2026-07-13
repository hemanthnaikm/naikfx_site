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

</script>
      
