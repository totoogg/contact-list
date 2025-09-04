import type { Contact, Group } from "../types";

export class StorageManager {
  private contactsKey = "contacts";
  private groupsKey = "groups";

  loadContacts(): Contact[] {
    const data = localStorage.getItem(this.contactsKey);
    return data ? JSON.parse(data) : [];
  }

  saveContacts(contacts: Contact[]): void {
    localStorage.setItem(this.contactsKey, JSON.stringify(contacts));
  }

  loadGroups(): Group[] {
    const data = localStorage.getItem(this.groupsKey);
    return data ? JSON.parse(data) : [];
  }

  saveGroups(groups: Group[]): void {
    localStorage.setItem(this.groupsKey, JSON.stringify(groups));
  }
}
