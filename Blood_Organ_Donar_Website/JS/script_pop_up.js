const overlay = document.getElementById("overlay");
const openButton = document.querySelector(".open-modal-btn");
const closeBtn = document.getElementById("closeBtn");
const footerCloseBtn = document.getElementById("footerCloseBtn");

// open modal
openButton.addEventListener("click", () => {
  overlay.style.display = "flex";
});

// close modal (X and footer button)
closeBtn.addEventListener("click", () => {
  overlay.style.display = "none";
});

footerCloseBtn.addEventListener("click", () => {
  overlay.style.display = "none";
});

// close when clicking outside the modal box
overlay.addEventListener("click", (e) => {
  if (e.target === overlay) {
    overlay.style.display = "none";
  }
});
