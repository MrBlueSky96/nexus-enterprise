export class Repository<T extends { id: number }> {
  private items: T[] = [];

  add(item: T): void {
    this.items.push(item);
  }

  getById(id: number): T | undefined {
    return this.items.find((item) => item.id === id);
  }

  update(id: number, changes: Partial<Omit<T, 'id'>>): T | undefined {
    const item = this.getById(id);

    if (!item) {
      return undefined;
    }

    Object.assign(item, changes);

    return item;
  }

  delete(id: number): boolean {
    const index = this.items.findIndex((item) => item.id === id);

    if (index === -1) {
      return false;
    }

    this.items.splice(index, 1);

    return true;
  }

  getAll(): readonly T[] {
    return [...this.items];
  }
}
