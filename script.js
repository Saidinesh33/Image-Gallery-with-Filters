const filterButtons = document.querySelectorAll(".filter-btn");
const images = document.querySelectorAll(".image-card");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxTitle = document.getElementById("lightboxTitle");
const closeBtn = document.getElementById("closeBtn");

// Filter Logic
filterButtons.forEach(button => {
    button.addEventListener("click", () => {

        filterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        const filter = button.dataset.filter;

        images.forEach(image => {
            if (filter === "all") {
                image.classList.remove("hide");
            } else {
                image.classList.toggle("hide", !image.classList.contains(filter));
            }
        });
    });
});

// Lightbox Logic
images.forEach(card => {
    card.addEventListener("click", () => {
        const img = card.querySelector("img");
        const title = card.querySelector(".overlay").textContent;

        lightbox.style.display = "flex";
        lightboxImg.src = img.src;
        lightboxTitle.textContent = title;
    });
});

closeBtn.addEventListener("click", () => {
    lightbox.style.display = "none";
});

lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
        lightbox.style.display = "none";
    }
});
