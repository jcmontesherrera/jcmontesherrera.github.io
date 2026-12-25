(function () {
  const root = document.documentElement;
  const button = document.querySelector("[data-palette-toggle]");
  if (!button) return;

  function apply(name) {
    const pilbara = name === "pilbara";
    root.classList.toggle("pilbara", pilbara);
    const spanish = document.documentElement.lang === "es";
    if (spanish) {
      button.setAttribute("aria-label", pilbara ? "Cambiar a noche Pelagic" : "Cambiar a día Pilbara");
    } else {
      button.setAttribute("aria-label", pilbara ? "Switch to Pelagic night" : "Switch to Pilbara day");
    }
    try {
      localStorage.setItem("palette", pilbara ? "pilbara" : "pelagic");
    } catch (e) {}
  }

  apply(root.classList.contains("pilbara") ? "pilbara" : "pelagic");
  button.addEventListener("click", function () {
    apply(root.classList.contains("pilbara") ? "pelagic" : "pilbara");
  });
})();
