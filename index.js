const formContent = document.querySelector("#full")

formContent.addEventListener("submit", (e)=>{
    const formMessage = document.querySelector("#messageText").value.trim()
    console.log("message sent")
    console.log(formMessage)
})