var bar = document.querySelector("#loading-bar");
var loader = document.querySelector("#loader");

function bringInShell() {
  loader.style.display = "none";
  document.querySelector("#main").classList.remove("waiting");
  document.querySelector(".site-footer").classList.remove("waiting");
}

window.addEventListener("load", function() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    bringInShell();
  } else {
    bar.classList.add("full");
    window.setTimeout(bringInShell, 2000);
  }
});
