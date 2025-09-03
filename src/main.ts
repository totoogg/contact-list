import { contactModal } from "./components/contactModal";

function closeModal(modal: HTMLElement) {
  setTimeout(() => {
    modal.style.display = "none";
  }, 300);
}

document
  .querySelector(".button--add-contact")
  ?.addEventListener("click", () => contactModal(closeModal)("add"));
