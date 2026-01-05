import { EmailVO } from "./value-objects/email.vo";
import { IdVO } from "./value-objects/id.vo";
import { NameVO } from "./value-objects/name.vo";

export class Customer {
  private constructor(
    private _id: IdVO,
    private _name: NameVO,
    private _email: EmailVO
  ) {}

  public static create(id: IdVO, name: NameVO, email: EmailVO) {
    return new Customer(id, name, email);
  }

  public get id() {
    return this._id.value;
  }

  public get name() {
    return this._name.value;
  }

  public get email() {
    return this._email.value;
  }
}
