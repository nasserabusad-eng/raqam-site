/* رقم (raqam.ai) — shared mobile nav drawer + games-hub category filter. */
(function(){
  "use strict";
  document.addEventListener("DOMContentLoaded", function(){

    /* ---- mobile nav drawer ---- */
    var btn = document.querySelector(".menu-btn");
    var nav = document.querySelector(".nav");
    if (btn && nav) {
      function closeNav(){ nav.classList.remove("open"); document.body.classList.remove("nav-open"); btn.setAttribute("aria-expanded","false"); }
      function openNav(){ nav.classList.add("open"); document.body.classList.add("nav-open"); btn.setAttribute("aria-expanded","true"); }
      btn.addEventListener("click", function(e){
        e.stopPropagation();
        nav.classList.contains("open") ? closeNav() : openNav();
      });
      document.addEventListener("click", function(e){
        if (document.body.classList.contains("nav-open") && !nav.contains(e.target) && e.target !== btn) closeNav();
      });
      Array.prototype.forEach.call(nav.querySelectorAll("a"), function(a){ a.addEventListener("click", closeNav); });
      document.addEventListener("keydown", function(e){ if (e.key === "Escape") closeNav(); });
    }

    /* ---- games-hub category filter bar ---- */
    var bar = document.querySelector(".filter-bar");
    if (bar) {
      var pills = Array.prototype.slice.call(bar.querySelectorAll(".fpill"));
      var sections = Array.prototype.slice.call(document.querySelectorAll(".gsec"));
      pills.forEach(function(p){
        p.addEventListener("click", function(){
          pills.forEach(function(x){ x.classList.remove("on"); });
          p.classList.add("on");
          var cat = p.getAttribute("data-filter");
          sections.forEach(function(s){
            if (cat === "all" || s.getAttribute("data-cat") === cat) s.classList.remove("hide");
            else s.classList.add("hide");
          });
        });
      });
    }
  });
})();
