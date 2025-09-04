import { contactModal } from "./components/contactModal";
import { groupModal } from "./components/groupModal";
import { renderContacts } from "./components/renderContacts";

function closeModal(modal: HTMLElement) {
  setTimeout(() => {
    modal.style.display = "none";
  }, 300);
}

document
  .querySelector(".button--add-contact")
  ?.addEventListener("click", () => contactModal(closeModal)("add"));
document
  .querySelector(".button--manage-groups")
  ?.addEventListener("click", () => groupModal(closeModal)());

renderContacts();
