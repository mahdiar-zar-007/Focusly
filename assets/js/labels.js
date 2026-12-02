const colorOptions = document.querySelectorAll(".label_modal_color");

colorOptions.forEach(color => {
    color.addEventListener("click", () => {

        colorOptions.forEach(option => {
            option.classList.remove("active");
        });

        color.classList.add("active");

    });
});