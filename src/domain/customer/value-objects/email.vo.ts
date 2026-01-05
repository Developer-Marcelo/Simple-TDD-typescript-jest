export class EmailVO {
  private constructor(private _email: string) {
    this.validate();
  }

  public static create(email: string) {
    return new EmailVO(email);
  }

  private validate() {
    if (!this._email || typeof this._email !== "string") {
      throw new Error("Email is required");
    }

    const value = this._email.trim();

    if (!value.includes("@")) {
      throw new Error("Email is invalid");
    }
  }

  public get value() {
    return this._email;
  }
}
