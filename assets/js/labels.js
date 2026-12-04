const icons = document.querySelectorAll(".icon_option");

icons.forEach(function(icon) {

    icon.addEventListener("click", function() {

        icons.forEach(function(item) {
            item.classList.remove("active");
        });

        icon.classList.add("active");

    });

});