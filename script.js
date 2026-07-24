function rand(min, max) {
  return Math.random() * (max - min) + min;
}

function getCssNumber(el, name, fallback) {
  const value = getComputedStyle(el).getPropertyValue(name).trim();
  return value ? parseFloat(value) : fallback;
}

function getCssTime(el, name, fallback) {
  const value = getComputedStyle(el).getPropertyValue(name).trim();
  return value ? parseFloat(value) : fallback;
}

function buildJitterText(el) {
  const text = el.dataset.text || el.textContent;
  el.innerHTML = "";

  const xMin = getCssNumber(el, "--jitter-x-min", -1);
  const xMax = getCssNumber(el, "--jitter-x-max", 1);
  const yMin = getCssNumber(el, "--jitter-y-min", -1);
  const yMax = getCssNumber(el, "--jitter-y-max", 1);
  const rotMin = getCssNumber(el, "--jitter-rot-min", -1);
  const rotMax = getCssNumber(el, "--jitter-rot-max", 1);
  const durMin = getCssTime(el, "--dur-min", 0.10);
  const durMax = getCssTime(el, "--dur-max", 0.26);
  const delayMin = getCssTime(el, "--delay-min", 0);
  const delayMax = getCssTime(el, "--delay-max", 0.30);

  const rainbowPalette = [
    "#ff4d4d",
    "#ff9f1c",
    "#ffe74c",
    "#5cff7a",
    "#4dd2ff",
    "#7a5cff",
    "#ff66c4"
  ];

  [...text].forEach((char, i) => {
    const span = document.createElement("span");

    if (char === " ") {
      span.className = "space";
      span.innerHTML = "&nbsp;";
    } else {
      span.className = "letter";

      /* Visible letter */
      span.textContent = char;

      /* Random timing you can tweak from CSS vars */
      span.style.setProperty("--dur", `${rand(durMin, durMax).toFixed(2)}s`);
      span.style.setProperty("--delay", `${rand(delayMin, delayMax).toFixed(2)}s`);

      /* Random movement points */
      span.style.setProperty("--x1", `${rand(xMin, xMax).toFixed(2)}px`);
      span.style.setProperty("--y1", `${rand(yMin, yMax).toFixed(2)}px`);
      span.style.setProperty("--r1", `${rand(rotMin, rotMax).toFixed(2)}deg`);

      span.style.setProperty("--x2", `${rand(xMin, xMax).toFixed(2)}px`);
      span.style.setProperty("--y2", `${rand(yMin, yMax).toFixed(2)}px`);
      span.style.setProperty("--r2", `${rand(rotMin, rotMax).toFixed(2)}deg`);

      span.style.setProperty("--x3", `${rand(xMin, xMax).toFixed(2)}px`);
      span.style.setProperty("--y3", `${rand(yMin, yMax).toFixed(2)}px`);
      span.style.setProperty("--r3", `${rand(rotMin, rotMax).toFixed(2)}deg`);

      span.style.setProperty("--x4", `${rand(xMin, xMax).toFixed(2)}px`);
      span.style.setProperty("--y4", `${rand(yMin, yMax).toFixed(2)}px`);
      span.style.setProperty("--r4", `${rand(rotMin, rotMax).toFixed(2)}deg`);

      /* Rainbow letters:
         each letter gets a different color */
      if (el.classList.contains("jitter-text-rainbow")) {
        span.style.setProperty(
          "--letter-color",
          rainbowPalette[i % rainbowPalette.length]
        );
      }
    }

    el.appendChild(span);
  });
}

document.querySelectorAll(".jitter-text").forEach(buildJitterText);