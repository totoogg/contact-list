export class CustomDropdown {
  private element: HTMLElement;
  private select: HTMLSelectElement;
  private events: { [key: string]: ((event: Event) => void)[] } = {};
  private _dataItems: string[] = [];

  constructor(container: HTMLElement) {
    this.element = container;
    this.select = this.element.querySelector("select") as HTMLSelectElement;
    this.bindEvents();
  }

  set dataItems(items: string[]) {
    this._dataItems = items;
    this.renderOptions();
  }

  get dataItems(): string[] {
    return this._dataItems;
  }

  bind(event: string, callback: (event: Event) => void): void {
    if (!this.events[event]) {
      this.events[event] = [];
    }
    this.events[event].push(callback);
    if (event === "change") {
      this.select.addEventListener("change", callback);
    } else if (event === "open" || event === "close") {
      console.log("open");
    }
  }

  private renderOptions(): void {
    this.select.innerHTML = "";
    this._dataItems.forEach((item) => {
      const option = document.createElement("option");
      option.value = item;
      option.textContent = item;
      this.select.appendChild(option);
    });
  }

  private bindEvents(): void {
    // Additional custom behavior if needed, e.g., custom UI
  }

  getValue(): string {
    return this.select.value;
  }

  setValue(value: string): void {
    this.select.value = value;
  }
}
