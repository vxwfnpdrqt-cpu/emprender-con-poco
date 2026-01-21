// Año automático en el footer
document.getElementById("year").textContent = new Date().getFullYear();

// Menú hamburguesa
document.getElementById("menuBtn").onclick = () => {
  const nav = document.getElementById("nav");
  nav.style.display = nav.style.display === "block" ? "none" : "block";
};

// Generador por presupuesto
document.getElementById("btnGenerar").onclick = () => {
  const v = document.getElementById("presupuesto").value;
  const r = document.getElementById("resultado");

  if (v === "0") {
    r.textContent =
      "Arrancá con servicios o preventas. Validá interés antes de gastar plata.";
  } else if (v === "1-10k") {
    r.textContent =
      "Invertí en una web simple y muestras chicas. Probá vender antes de comprar mucho.";
  } else if (v === "10-50k") {
    r.textContent =
      "Elegí un producto o servicio principal. Stock mínimo y precios claros.";
  } else if (v === "50-300k") {
    r.textContent =
      "Escalá con control. Medí costos, margen y reposición.";
  } else {
    r.textContent = "Elegí un rango de presupuesto.";
  }
};

// Registrar Service Worker
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./service-worker.js");
}
