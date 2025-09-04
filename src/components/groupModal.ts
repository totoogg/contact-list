export function groupModal(closeModal: (modal: HTMLElement) => void) {
  return function openGroupModal() {
    const modal = document.getElementById("group-modal") as HTMLElement;
    modal.innerHTML = `
    <div class="modal__content">
      <div class="modal__title">
          <h2>Группы контактов</h2>
          <div class="close">
            <img src="./src/assets/icon/close.svg" alt="close" />
          </div>
        </div>
      <div class="group">
      
            <input type="text" id="new-group"  placeholder="Введите название">
            <button class="button button--delete-group" data-name="asd"></button>
          
      </div>
      <div class="button__block">
        <button class="button button--add-group">Добавить</button>
        <button class="button button--save">Сохранить</button>
      </div>
            
    </div>
  `;

    modal.style.display = "block";

    const modalContent = document.querySelector(
      ".modal__content"
    ) as HTMLElement;

    modalContent.classList.remove("animate-modal-open");

    const addBtn = modal.querySelector(".button--add-group") as HTMLElement;
    addBtn.addEventListener("click", () => {
      const name = (document.getElementById("new-group") as HTMLInputElement)
        .value;
      if (name) {
        closeModal(modal);
        openGroupModal();
      }
    });

    modal.querySelectorAll(".button--delete-group").forEach((btn) => {
      btn.addEventListener("click", () => {
        closeModal(modal);
        const name = btn.getAttribute("data-name")!;
        const handelConfirm = () => {
          console.log("delete");
        };
        openConfirmModal(handelConfirm, closeModal);
      });
    });

    document.querySelector("#group-modal")?.addEventListener("click", (e) => {
      const classes = (e.target as HTMLElement).className;

      if (String(classes.split(" ")[0]) === "modal") {
        modalContent.classList.add("animate-modal-open");
        closeModal(modal);
      }
    });

    modal.querySelector(".button--save")?.addEventListener("click", () => {
      modalContent.classList.add("animate-modal-open");
      closeModal(modal);
    });
  };
}

function openConfirmModal(
  cb: () => void,
  closeModal: (modal: HTMLElement) => void
) {
  const modal = document.getElementById("confirm-modal") as HTMLElement;
  modal.innerHTML = `
    <div class="confirm-modal__content">
      <div class="close">
        <img src="./src/assets/icon/close.svg" alt="close" />
      </div>
      <h2>Удалить группу?</h2>
      <p>Удаление группы повлечет за собой удаление контактов связанных с этой группой</p>
      <div class="button__block">
        <button class="button button--confirm">Да, удалить</button>
        <button class="button button--cancel">Отмена</button>
      </div>
    </div>
  `;
  modal.style.display = "flex";
  modal.classList.remove("animate-modal-open");

  modal.querySelector(".button--confirm")?.addEventListener("click", () => {
    modal.classList.add("animate-modal-open");
    cb();
    closeModal(modal);
  });

  document.querySelector("#confirm-modal")?.addEventListener("click", (e) => {
    const classes = (e.target as HTMLElement).className;

    if (String(classes.split(" ")[0]) === "confirm-modal") {
      modal.classList.add("animate-modal-open");
      closeModal(modal);
    }
  });

  modal.querySelector(".button--cancel")?.addEventListener("click", () => {
    modal.classList.add("animate-modal-open");
    closeModal(modal);
  });
}
