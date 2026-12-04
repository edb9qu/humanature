
const welcomebuttons = document.querySelectorAll(".promptbuttons");//this targets all buttons with prompt buttons class


welcomebuttons.forEach((button) => {
    const id_list = ["healthy", "save", "protect"]
    button.addEventListener("click", () => {
        button.classList.toggle("sparkle");
        console.log("Current classes:", button.className);
        // center this one
        const updatedid_list = id_list.filter(item => item !== button.id)
        console.log(updatedid_list)
    });
});
