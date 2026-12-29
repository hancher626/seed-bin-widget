const LABEL_INSIDE_THRESHOLD = 40;
const FILL_WATCH_THRESHOLD = 90;
const FILL_ANIMATION_MS = 700;

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

document.documentElement.style.setProperty("--fill-watch", FILL_WATCH_THRESHOLD);

document.querySelectorAll(".show-threshold").forEach(function (bin) {
    bin.dataset.thresholdLabel = FILL_WATCH_THRESHOLD + "%";
});

function renderBin(bin, fill) {
    const value = Math.min(100, Math.max(0, fill));
    bin.style.setProperty("--fill", value);
    bin.setAttribute("aria-valuenow", value);
    bin.querySelector(".bin-label").textContent = value + "%";
    bin.classList.toggle("label-on-fill", value >= LABEL_INSIDE_THRESHOLD);

    const isWatch =
        value >= FILL_WATCH_THRESHOLD || bin.dataset.status === "watch";
    bin.classList.toggle("is-watch", isWatch);
    bin.classList.toggle("is-ok", !isWatch);

    const caption = bin.closest(".widget-card").querySelector(".widget-caption");
    if (caption && bin.dataset.name) {
        caption.textContent = bin.dataset.name + ", " + value + "% full";
    }
    bin.dataset.current = value;
}

function animateBin(bin, target) {
    const start = Number(bin.dataset.current || 0);
    if (prefersReducedMotion) {
        renderBin(bin, target);
        return;
    }
    const startTime = performance.now();
    function step(now) {
        const progress = Math.min(1, (now - startTime) / FILL_ANIMATION_MS);
        const eased = 1 - Math.pow(1 - progress, 3);
        renderBin(bin, start + (target - start) * eased);
        if (progress < 1) {
            requestAnimationFrame(step);
        }
    }
    requestAnimationFrame(step);
}

document.querySelectorAll(".bin[data-fill]").forEach(function (bin) {
    animateBin(bin, Number(bin.dataset.fill));
});

const slider = document.getElementById("fill-demo");
const sliderValue = document.querySelector(".demo-value");
const demoBin = document.getElementById("bin-d");
if (slider && demoBin) {
    slider.addEventListener("input", function () {
        const value = Number(slider.value);
        renderBin(demoBin, value);
        sliderValue.textContent = value + "%";
    });
}