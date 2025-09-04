import type { Contact } from "../types";

export function renderContacts() {
  const list = document.querySelector(".contacts-list") as HTMLElement;
  list.innerHTML = "";
  const contacts: Contact[] = [
    { id: "1", name: "1", phone: "1", group: "1" },
    { id: "2", name: "2", phone: "2", group: "1" },
    { id: "3", name: "3", phone: "3", group: "2" },
  ];
  const groups = ["1", "2"];

  groups.forEach((group) => {
    const item = document.createElement("div");
    item.classList.add("group-dropdown");
    item.setAttribute("data-id", group);
    item.innerHTML = `
    <span class="name-group">${group}</span>
    `;
    list.appendChild(item);

    item.addEventListener("click", () => {
      if (item.getAttribute("data-state") === "active") {
        item.setAttribute("data-state", "");
      } else {
        item.setAttribute("data-state", "active");
      }
    });
  });

  contacts.forEach((contact) => {
    const list = document.querySelector(
      `.group-dropdown[data-id="${contact.group}"]`
    ) as HTMLElement;
    const item = document.createElement("div");
    item.classList.add("contacts-list__item");
    item.innerHTML = `
      <span class="name">${contact.name}</span>
      <div class="content">
      
        <span class="phone">${contact.phone}</span>

        <div class="button__block">
        
          <button class="button button--edit" data-id="${contact.id}"></button>
          <button class="button button--delete" data-id="${contact.id}"></button>
        </div>
      </div>
    `;
    list.appendChild(item);
  });
}
