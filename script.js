
document.querySelectorAll(".navbar .nav-link").forEach(function(link) {
    link.addEventListener("click", function() {
        const menu = document.querySelector("#navMenu");

        if (menu.classList.contains("show")) {
            bootstrap.Collapse.getOrCreateInstance(menu).hide();
        }
    });
});
