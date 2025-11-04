import { getRandomPalette, formatColorName } from "./palette.js";

const paletteGrid = document.getElementById("paletteGrid");
const generateButton = document.getElementById("generatePalette");
const toggleThemeButton = document.getElementById("toggleTheme");
const toast = document.getElementById("toast");

const renderPalette = (palette) => {
  paletteGrid.innerHTML = "";

  palette.forEach((hex) => {
    const swatch = document.createElement("button");
    swatch.className = "swatch";
    swatch.setAttribute("role", "listitem");
    swatch.setAttribute("data-color", hex);
    swatch.setAttribute("aria-label", `Copy ${hex} to clipboard`);

    const colorPreview = document.createElement("span");
    colorPreview.className = "swatch__color";
    colorPreview.style.background = hex;

    const meta = document.createElement("span");
    meta.className = "swatch__meta";
    meta.innerHTML = `<span>${formatColorName(hex)}</span><span>${hex}</span>`;

    swatch.append(colorPreview, meta);
    swatch.addEventListener("click", () => copyColor(hex));
    paletteGrid.appendChild(swatch);
  });
};

const copyColor = async (hex) => {
  try {
    await navigator.clipboard.writeText(hex);
    showToast(`${hex} copied to clipboard`);
  } catch (error) {
    showToast("Copy not supported in this browser");
  }
};

const showToast = (message) => {
  toast.textContent = message;
  if (!toast.open) {
    toast.show();
    setTimeout(() => toast.close(), 2200);
  } else {
    toast.close();
    requestAnimationFrame(() => {
      toast.textContent = message;
      toast.show();
    });
  }
};

const toggleTheme = () => {
  const currentTheme = document.documentElement.getAttribute("data-theme");
  if (currentTheme === "dark") {
    document.documentElement.removeAttribute("data-theme");
    localStorage.removeItem("palette-theme");
  } else {
    document.documentElement.setAttribute("data-theme", "dark");
    localStorage.setItem("palette-theme", "dark");
  }
};

const loadThemePreference = () => {
  const preference = localStorage.getItem("palette-theme");
  if (preference === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
  }
};

const init = () => {
  loadThemePreference();
  renderPalette(getRandomPalette());

  generateButton.addEventListener("click", () => {
    renderPalette(getRandomPalette());
  });

  toggleThemeButton.addEventListener("click", toggleTheme);
};

init();
