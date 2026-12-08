const galleryButtons = Array.from(document.querySelectorAll(".gallery-trigger"));
const lightbox = document.querySelector("#lightbox");

if (galleryButtons.length && lightbox && typeof lightbox.showModal === "function") {
    const closeButton = document.querySelector("#lightbox-close");
    const previousButton = document.querySelector("#lightbox-previous");
    const nextButton = document.querySelector("#lightbox-next");
    const image = document.querySelector("#lightbox-image");
    const caption = document.querySelector("#lightbox-caption");
    const position = document.querySelector("#lightbox-position");
    const fallback = document.querySelector("#lightbox-fallback");
    const captions = galleryButtons.map((button) => button.parentElement.querySelector("figcaption").textContent);
    let activeIndex = 0;
    let activeTrigger = null;
    let imageRequest = 0;

    function renderActiveImage() {
        const selectedImage = galleryButtons[activeIndex].querySelector("img");
        const request = ++imageRequest;
        const source = selectedImage.currentSrc || selectedImage.src;
        const isSameSource = image.src === source;
        caption.textContent = captions[activeIndex];
        position.textContent = `Image ${activeIndex + 1} of ${captions.length}`;
        image.alt = selectedImage.alt;
        image.hidden = true;
        fallback.textContent = "Loading image...";
        fallback.hidden = false;
        image.onload = () => {
            if (request !== imageRequest) return;
            image.hidden = false;
            fallback.hidden = true;
        };
        image.onerror = () => {
            if (request !== imageRequest) return;
            image.hidden = true;
            fallback.textContent = "This image could not be loaded.";
            fallback.hidden = false;
        };
        if (isSameSource && image.complete) {
            if (image.naturalWidth > 0) image.onload();
            else image.onerror();
            return;
        }

        image.src = source;
        image.loading = "eager";
    }

    function moveImage(direction) {
        activeIndex = (activeIndex + direction + galleryButtons.length) % galleryButtons.length;
        renderActiveImage();
    }

    galleryButtons.forEach((button, index) => {
        button.addEventListener("click", () => {
            activeTrigger = button;
            activeIndex = index;
            renderActiveImage();
            lightbox.showModal();
            closeButton.focus();
        });
    });

    lightbox.addEventListener("close", () => {
        if (activeTrigger) activeTrigger.focus();
        activeTrigger = null;
    });
    closeButton.addEventListener("click", () => lightbox.close());
    previousButton.addEventListener("click", () => moveImage(-1));
    nextButton.addEventListener("click", () => moveImage(1));
    lightbox.addEventListener("click", (event) => {
        if (event.target === lightbox) lightbox.close();
    });
    lightbox.addEventListener("keydown", (event) => {
        if (event.key === "ArrowLeft") {
            event.preventDefault();
            moveImage(-1);
        }
        if (event.key === "ArrowRight") {
            event.preventDefault();
            moveImage(1);
        }
    });
}