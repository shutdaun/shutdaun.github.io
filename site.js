"use strict";

const KEY = "site-lang";
const buttons = document.querySelectorAll("[data-lang]");

function applyLang(lang) {
  const value = lang === "en" ? "en" : "ru";
  document.documentElement.lang = value;
  for (const node of document.querySelectorAll("[lang]")) {
    if (node !== document.documentElement) node.hidden = node.getAttribute("lang") !== value;
  }
  for (const button of buttons) {
    button.setAttribute("aria-pressed", String(button.dataset.lang === value));
  }
  try {
    localStorage.setItem(KEY, value);
  } catch (error) {
    return;
  }
}

for (const button of buttons) {
  button.addEventListener("click", () => applyLang(button.dataset.lang));
}

let saved = "ru";
try {
  const stored = localStorage.getItem(KEY);
  if (stored === "en") saved = "en";
} catch (error) {
  saved = "ru";
}

applyLang(saved);
