/* Cole os dois links definitivos da Hotmart abaixo, depois de conferir os valores. */
(function () {
  const links = {
    completo: "https://pay.hotmart.com/X108612856C?off=qi4hlda1&checkoutMode=10" // Plan Completo US$ 9
  };
  const labels = { completo: "Elegir el Completo" };
  document.querySelectorAll("[data-bn-plan]").forEach(function (button) {
    const plan = button.dataset.bnPlan;
    try {
      const url = new URL(links[plan]);
      if (url.protocol !== "https:" || url.hostname !== "pay.hotmart.com") return;
      button.href = url.href;
      button.setAttribute("data-checkout", "");
      button.removeAttribute("role");
      button.removeAttribute("aria-disabled");
      button.textContent = labels[plan];
    } catch (_) { /* Sem link confirmado: não direcionar ao preço antigo. */ }
  });
})();
