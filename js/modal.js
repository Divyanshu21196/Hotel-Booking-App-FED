document.addEventListener("DOMContentLoaded", function () {
  // Only show on small screens
  if (window.innerWidth <= 600) {
    const modal = document.createElement("div");
    modal.className = "custom-modal";

    modal.innerHTML = `
      <div class="custom-modal__content">
        <h2>Notice</h2>
        <p>This application is for web only. No worries! If you want me to work on your project, I know responsive CSS as well.</p>
        <button class="custom-modal__close">Got it</button>
      </div>
    `;

    document.body.appendChild(modal);

    document.querySelector(".custom-modal__close").addEventListener("click", () => {
      modal.style.display = "none";
    });
  }
});
