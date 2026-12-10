// 1. Navegación entre las 3 interfaces (Segmentos 1, 2 y 3)
const navButtons = document.querySelectorAll(".nav-btn");
const screens = document.querySelectorAll(".screen");

navButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    navButtons.forEach((b) => b.classList.remove("active"));
    screens.forEach((s) => s.classList.remove("active"));

    btn.classList.add("active");
    document.getElementById(btn.dataset.target).classList.add("active");
  });
});

// 2. Glosario contextual (Segmento 1 - Diseño Inclusivo / Comprensibilidad)
const glossaryDefinitions = {
  wireframes: "Wireframes: bocetos básicos que muestran dónde va cada botón o sección antes de diseñar colores.",
  heuristica: "Evaluación Heurística: revisión rápida para comprobar si una pantalla es fácil de entender y usar."
};

const glossaryBox = document.getElementById("glossary-box");
document.querySelectorAll(".term-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    glossaryBox.textContent = glossaryDefinitions[btn.dataset.term];
  });
});

// 3. Simulación IA y control del usuario — Segmento 1
const aiToggle1 = document.getElementById("ai-toggle-1");
const aiContent1 = document.getElementById("ai-content-1");
const aiFeedback1 = document.getElementById("ai-feedback-1");

aiToggle1.addEventListener("change", () => {
  aiContent1.style.display = aiToggle1.checked ? "block" : "none";
});

document.getElementById("btn-mastered-1").addEventListener("click", () => {
  aiFeedback1.textContent = "✔ Habilidad marcada como dominada. La IA actualizó tu ruta al siguiente nivel.";
});

document.getElementById("btn-dismiss-1").addEventListener("click", () => {
  aiFeedback1.textContent = "Recomendación ocultada según tu preferencia.";
});

// 4. Simulación IA y control del usuario — Segmento 2
document.getElementById("btn-recalc-2").addEventListener("click", () => {
  const checked = document.querySelectorAll(".crit-2:checked").length;
  const feedback2 = document.getElementById("ai-feedback-2");
  feedback2.textContent = `✔ Filtro recalculado con ${checked} criterio(s) definido(s) por ti.`;
});

// 5. Postulación guiada por pasos + Simulación IA — Segmento 3
const step1 = document.getElementById("step-1");
const step2 = document.getElementById("step-2");
const stepNum = document.getElementById("step-num");

document.getElementById("btn-next-step").addEventListener("click", () => {
  step1.classList.add("hidden");
  step2.classList.remove("hidden");
  stepNum.textContent = "2";
});

document.getElementById("btn-prev-step").addEventListener("click", () => {
  step2.classList.add("hidden");
  step1.classList.remove("hidden");
  stepNum.textContent = "1";
});

const aiContent3 = document.getElementById("ai-content-3");
const aiFeedback3 = document.getElementById("ai-feedback-3");

document.getElementById("btn-accept-3").addEventListener("click", () => {
  aiFeedback3.textContent = "✔ Mostrando 3 vacantes de Customer Success compatibles con tu perfil.";
});

document.getElementById("btn-remove-3").addEventListener("click", () => {
  aiFeedback3.textContent = "Sugerencia eliminada de tu perfil.";
});

document.getElementById("btn-manual-3").addEventListener("click", () => {
  const isHidden = aiContent3.classList.toggle("hidden");
  aiFeedback3.textContent = isHidden
    ? "Modo búsqueda manual activado: asistencia IA pausada por el usuario."
    : "";
});