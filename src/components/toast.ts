export function showToast(message: string) {
  const toast = document.createElement("div");
  toast.classList.add("toast");
  toast.innerHTML = `
    <img src="./src/assets/icon/ok.svg" alt="ok" />${message}
  `;
  document.querySelector(".toast-container")?.appendChild(toast);
  setTimeout(() => toast.classList.add("toast--visible"), 10);
  setTimeout(() => {
    toast.classList.remove("toast--visible");
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}
