export class NameVO {
  private constructor(private _name: string) {
    this.validate();
  }

  public static create(name: string) {
    return new NameVO(name);
  }

  private validate() {
    if (!this._name || typeof this._name !== "string") {
      throw new Error("Name is required");
    }

    const value = this._name.trim();

    if (value.length < 3) {
      throw new Error("Name must be at least 3 characters long");
    }
    if (value.length > 100) {
      throw new Error("Name must be at most 100 characters long");
    }
  }

  public get value() {
    return this._name;
  }
}
