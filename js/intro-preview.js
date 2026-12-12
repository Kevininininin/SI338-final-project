const preview = document.querySelector(".preview-image");
const prompt = document.querySelector(".preview-prompt");

const images = {
    "topic-research": "research-pre.jpeg",
    "topic-systems": "framer-campus-amba.jpeg",
    "topic-interviews": "yale-pre.JPG",
    "topic-testing": "yale-final-certifi.jpeg",
    "topic-accessibility": "cai-presenting.jpeg"
};

const spans = document.querySelectorAll("#intro-title span");

for (const span of spans) {
    span.addEventListener("mouseenter", function() {
        preview.src = "images/landing-images/" + images[span.className];
        preview.classList.toggle("yale-certificate", span.className === "topic-testing");
        preview.hidden = false;
        prompt.hidden = true;
    });

    // span.addEventListener("mouseleave", function() {
        // preview.hidden = true;
        // prompt.hidden = false;
    // });
}
