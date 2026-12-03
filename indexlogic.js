const startgrowing = document.getElementById("grow-button")

addEventListener("click", function(){
    const visited = localStorage.getItem("userdata")
    if (visited !== null){
        window.location.href = 'dashboard.html';
    }
    else{
        window.location.href = 'welcome.html'; //at this moment, it should always link to this because the item is never set
    }
    //error handling should later be implemented

})
const welcomebuttons = document.querySelectorAll(".promptbuttons");//this targets all buttons with prompt buttons class


welcomebuttons.forEach((button) => {
    button.addEventListener("click", (e) => {
        e.preventDefault();
        button.classList.toggle("sparkle");
        return false;
    });
});
