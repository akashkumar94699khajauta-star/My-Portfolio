document.addEventListener("DOMContentLoaded", () => {
    const photo = document.querySelector("#home img");

    if (photo) {
        photo.animate(
            [
                { opacity: 0, transform: "scale(0.7)" },
                { opacity: 1, transform: "scale(1)" }
            ],
            { duration: 1200, easing: "ease-out" }
        );
    }
});
document.querySelectorAll(".skill-card").forEach(card => {
    card.addEventListener("click", () => {
        alert("My Skill: " + card.textContent.trim());
    });
});