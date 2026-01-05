export class IdVO {
  private constructor(private _id: string) {
    this.validate();
  }

  public static create(id: string) {
    return new IdVO(id);
  }

  private validate() {
    if (!this._id || typeof this._id !== "string") {
      throw new Error("Id is required");
    }
    const value = this._id.trim();

    if (value.length !== 36) {
      throw new Error("Id must be a UUID");
    }
  }

  public get value() {
    return this._id;
  }
}
