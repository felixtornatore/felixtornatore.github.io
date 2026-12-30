
const video = document.querySelector(".hero-video");

// =========================================
// VIDEO CONTROLS
// =========================================

document.addEventListener("keydown", (event) => {
    if (event.code === "Space") {

        if (event.target.closest("button, a, input, textarea, select")) {
            return;
        }

        event.preventDefault();

        if (video.paused) {
            video.play().catch(error => {
                console.warn("Video playback could not start:", error);
            });
        } else {
            video.pause();
        }
    }
});


// =========================================
// CV POPUP
// =========================================

const cvModal = document.getElementById("cvModal");
const cvBtn = document.getElementById("cvBtn");

cvBtn.addEventListener("click", () => {
    cvModal.style.display = "flex";
});

cvModal.addEventListener("click", (event) => {
    if (event.target === cvModal) {
        cvModal.style.display = "none";
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        cvModal.style.display = "none";
    }
});


// =========================================
// CONTENT TRANSITIONS
// =========================================

const publicationsBtn = document.getElementById("publicationsBtn");
const contactBtn = document.getElementById("contactBtn");

const homeContent = document.getElementById("homeContent");
const publicationsContent = document.getElementById("publicationsContent");
const contactContent = document.getElementById("contactContent");

function showContent(contentToShow) {
    homeContent.classList.toggle("active", contentToShow === homeContent);
    publicationsContent.classList.toggle("active", contentToShow === publicationsContent);
    contactContent.classList.toggle("active", contentToShow === contactContent);
}

publicationsBtn.addEventListener("click", (event) => {
    event.preventDefault();

    const isAlreadyVisible = publicationsContent.classList.contains("active");

    showContent(isAlreadyVisible ? homeContent : publicationsContent);
});

contactBtn.addEventListener("click", (event) => {
    event.preventDefault();

    const isAlreadyVisible = contactContent.classList.contains("active");

    showContent(isAlreadyVisible ? homeContent : contactContent);
});


// =========================================
// VISUALIZATION MODE SELECTOR
// =========================================

const modeToggle = document.getElementById("modeToggle");
const modeMenu = document.getElementById("modeMenu");
const currentMode = document.getElementById("currentMode");
const videoSource = video.querySelector("source");
const modeOptions = document.querySelectorAll(".mode-option");

const modes = {

    density: {
        label: "DENSITY",
        video: "videos/main_page_video_density.mp4"
    },

    temperature: {
        label: "TEMPERATURE",
        video: "videos/main_page_video_temperature.mp4"
    },

    pressure: {
        label: "PRESSURE",
        video: "videos/main_page_video_pressure.mp4"
    }

};


// Initial mode
document.body.dataset.mode = "density";


// Close dropdown
function closeModeMenu() {
    modeMenu.classList.remove("show");
    modeToggle.classList.remove("open");

    modeToggle.setAttribute("aria-expanded", "false");
}


// Open / close dropdown
modeToggle.addEventListener("click", () => {

    const isOpen = modeMenu.classList.toggle("show");

    modeToggle.classList.toggle("open", isOpen);

    modeToggle.setAttribute("aria-expanded", String(isOpen));

});


// Select visualization mode
modeOptions.forEach((option) => {

    option.addEventListener("click", () => {

        const selectedMode = option.dataset.mode;
        const mode = modes[selectedMode];

        if (!mode) return;


        // Change CSS color palette
        document.body.dataset.mode = selectedMode;


        // Update button label
        currentMode.textContent = mode.label;


        // Update active option
        modeOptions.forEach((item) => {

            const isSelected = item === option;

            item.classList.toggle("active", isSelected);

            item.setAttribute("aria-pressed", String(isSelected));

        });


        // Change background video
        const wasPaused = video.paused;

        videoSource.src = mode.video;

        video.load();


        // Preserve previous playback state
        if (!wasPaused) {

            video.play().catch((error) => {
                console.warn("The selected video could not autoplay:", error);
            });

        }

        // Close dropdown
        closeModeMenu();

    });

});


// Close dropdown when clicking outside
document.addEventListener("click", (event) => {

    if (!event.target.closest(".visualization-selector")) {
        closeModeMenu();
    }

});


// Close dropdown with Escape
document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {
        closeModeMenu();
    }

});
