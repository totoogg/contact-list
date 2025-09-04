import type { Contact } from "../types";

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

  loadGroups(): string[] {
    const data = localStorage.getItem(this.groupsKey);
    return data ? JSON.parse(data) : [];
  }

  saveGroups(groups: string[]): void {
    localStorage.setItem(this.groupsKey, JSON.stringify(groups));
  }
}
