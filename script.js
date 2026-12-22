/* Edit interaction labels and role text here; colours are in style.css and links in index.html. */
"use strict";

const root = document.documentElement;
const themeToggle = document.querySelector(".theme-toggle");
const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
const themeKey = "devaraj-portfolio-theme";

function applyTheme(theme) {
  if (theme) {
    root.dataset.theme = theme;
  } else {
    delete root.dataset.theme;
  }
  const dark = theme ? theme === "dark" : systemTheme.matches;
  themeToggle.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
  themeToggle.setAttribute("title", dark ? "Switch to light theme" : "Switch to dark theme");
  document.querySelector('meta[name="theme-color"]').content = dark ? "#111916" : "#f5f4ef";
}

let savedTheme = null;
try {
  savedTheme = localStorage.getItem(themeKey);
} catch (error) {
  savedTheme = null;
}
applyTheme(savedTheme === "light" || savedTheme === "dark" ? savedTheme : null);

themeToggle.addEventListener("click", () => {
  const currentDark = root.dataset.theme
    ? root.dataset.theme === "dark"
    : systemTheme.matches;
  const nextTheme = currentDark ? "light" : "dark";
  try {
    localStorage.setItem(themeKey, nextTheme);
  } catch (error) {
    // Theme still changes for this page view when storage is unavailable.
  }
  applyTheme(nextTheme);
});

systemTheme.addEventListener("change", () => {
  if (!root.dataset.theme) applyTheme(null);
});

const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector(".primary-nav");

function closeMenu() {
  menuToggle.setAttribute("aria-expanded", "false");
  primaryNav.classList.remove("is-open");
}

menuToggle.addEventListener("click", () => {
  const open = menuToggle.getAttribute("aria-expanded") !== "true";
  menuToggle.setAttribute("aria-expanded", String(open));
  primaryNav.classList.toggle("is-open", open);
});

primaryNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) closeMenu();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

const filterButtons = document.querySelectorAll(".filter-button");
const projects = document.querySelectorAll(".project[data-category]");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    projects.forEach((project) => {
      const categories = project.dataset.category.split(" ");
      project.hidden = filter !== "all" && !categories.includes(filter);
    });
  });
});

const roleLine = document.querySelector(".role-text");
const roles = [
  "CSE (AI & ML) student",
  "Data & analytics intern",
  "Software project collaborator"
];
let roleIndex = 0;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (!reduceMotion.matches) {
  window.setInterval(() => {
    roleIndex = (roleIndex + 1) % roles.length;
    roleLine.textContent = roles[roleIndex];
  }, 3200);
}
