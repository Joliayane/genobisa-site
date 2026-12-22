(function () {
  var root = document.documentElement;

  // Theme toggle (remembers choice)
  try {
    var saved = localStorage.getItem("theme");
    if (saved) root.setAttribute("data-theme", saved);
  } catch (e) {}
  document.getElementById("themeBtn").addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
  });

  // Mobile menu
  var links = document.getElementById("links");
  document.getElementById("menuBtn").addEventListener("click", function () {
    links.classList.toggle("open");
  });
  links.addEventListener("click", function () { links.classList.remove("open"); });

  // Active nav link on scroll
  var navLinks = Array.prototype.slice.call(links.querySelectorAll("a"));
  var sections = navLinks.map(function (a) { return document.querySelector(a.getAttribute("href")); });
  function onScroll() {
    var y = window.scrollY + 140, idx = 0;
    sections.forEach(function (s, i) { if (s && s.offsetTop <= y) idx = i; });
    navLinks.forEach(function (a, i) { a.classList.toggle("active", i === idx); });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Reveal on scroll
  var items = document.querySelectorAll(".section-head, .note, .tk, .photo-frame, .g, .card, .cert");
  items.forEach(function (el) { el.classList.add("reveal"); });
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("in"); });
  }

  // Certificate lightbox
  var box = document.createElement("div");
  box.className = "lightbox";
  box.innerHTML = '<img alt="" />';
  document.body.appendChild(box);
  var boxImg = box.querySelector("img");
  document.addEventListener("click", function (e) {
    var img = e.target.closest && e.target.closest(".cert .ph img");
    if (img) { boxImg.src = img.src; boxImg.alt = img.alt; box.classList.add("open"); return; }
    if (box.classList.contains("open")) box.classList.remove("open");
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") box.classList.remove("open");
  });
})();
