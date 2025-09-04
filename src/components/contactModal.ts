import type { Contact } from "../types";

export function contactModal(closeModal: (modal: HTMLElement) => void) {
  return (mode: "add" | "edit", contact?: Contact) => {
    const modal = document.getElementById("contact-modal") as HTMLElement;
    modal.innerHTML = `
      <div class="modal__content">
        <div class="modal__title">
          <h2>${mode === "add" ? "Добавление" : "Редактирование"} контактa</h2>
          <div class="close">
            <img src="./src/assets/icon/close.svg" alt="close" />
          </div>
        </div>
        <input class="input contact error" type="text" id="name" placeholder="Введите ФИО" value="${
          contact?.name || ""
        }">
        <p class="error-text">Поле является обязательным</p>
        <input class="input contact" type="text" id="phone" placeholder="Введите номер" value="${
          contact?.phone || ""
        }">
        <div class="group-dropdown" data-state="">
          <div class="group-dropdown__select__title" data-default="Выберите группу">Выберите группу</div>
          <div class="group-dropdown__select__content">
            <input id="singleSelect0" class="group-dropdown__select__input" type="radio" name="singleSelect" checked />
            <label for="singleSelect0" class="group-dropdown__select__label">Выберите группу</label>
            
            <input id="singleSelect4" class="group-dropdown__select__input" type="radio" name="singleSelect" />
            <label for="singleSelect4" class="group-dropdown__select__label">Option 4</label>
  
          </div>
        </div>
        <button class="button button--save">Сохранить</button>
      </div>
    `;
    modal.style.display = "block";

    const modalContent = document.querySelector(
      ".modal__content"
    ) as HTMLElement;

    modalContent.classList.remove("animate-modal-open");

    const selectSingle = document.querySelector(
      ".group-dropdown"
    ) as HTMLElement;
    const selectSingle_title = selectSingle.querySelector(
      ".group-dropdown__select__title"
    ) as HTMLElement;
    const selectSingle_labels = selectSingle.querySelectorAll(
      ".group-dropdown__select__label"
    );

    selectSingle_title.addEventListener("click", () => {
      if (selectSingle.getAttribute("data-state") === "active") {
        selectSingle.setAttribute("data-state", "");
      } else {
        selectSingle.setAttribute("data-state", "active");
      }
    });

    for (let i = 0; i < selectSingle_labels.length; i++) {
      selectSingle_labels[i].addEventListener("click", (e) => {
        const text = (e.target as HTMLElement).textContent;
        selectSingle_title.textContent = text;
        if (text !== "Выберите группу") {
          selectSingle_title.classList.add("active");
        }
        selectSingle.setAttribute("data-state", "");
      });
    }

    const closeBtn = modal.querySelector(".close") as HTMLElement;
    closeBtn.addEventListener("click", () => {
      modalContent.classList.add("animate-modal-open");
      closeModal(modal);
    });

    const saveBtn = modal.querySelector(".button--save") as HTMLElement;
    saveBtn.addEventListener("click", () => {
      const name = (document.getElementById("name") as HTMLInputElement).value;
      const phone = (document.getElementById("phone") as HTMLInputElement)
        .value;
      const group = (
        document.querySelector(
          ".group-dropdown__select__title"
        ) as HTMLInputElement
      ).textContent;

      console.log(name);
      console.log(phone);
      console.log(group);

      closeModal(modal);
    });

    document.querySelector(".modal")?.addEventListener("click", (e) => {
      const classes = (e.target as HTMLElement).className;

      if (String(classes.split(" ")[0]) === "modal") {
        modalContent.classList.add("animate-modal-open");
        closeModal(modal);
      }
    });
  };
}
