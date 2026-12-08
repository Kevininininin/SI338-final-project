const preview = document.querySelector(".preview-image");
const prompt = document.querySelector(".preview-prompt");

const colors = {
    "topic-research": "#dce5ef",
    "topic-systems": "#e6def0",
    "topic-interviews": "#f3e2d5",
    "topic-testing": "#dceadd",
    "topic-accessibility": "#f1e8c9"
};

const spans = document.querySelectorAll("#intro-title span");

for (let i = 0; i < 5; i++) {
    let span = spans[i];

    span.addEventListener("mouseenter", function() {
        preview.style.backgroundColor = colors[span.className];
        preview.style.display = "block";
        prompt.style.display = "none";
    });

    span.addEventListener("mouseleave", function() {
        preview.style.display = "none";
        prompt.style.display = "block";
    });
}
