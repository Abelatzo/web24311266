document.addEventListener("DOMContentLoaded", () => {
    const imagen = document.getElementById("imagenDarkSouls");
    const videoSection = document.getElementById("Video");

    imagen.addEventListener("click", () => {
        videoSection.style.display = "block";

        videoSection.scrollIntoView({
            behavior: "smooth"
        });
    });
});
