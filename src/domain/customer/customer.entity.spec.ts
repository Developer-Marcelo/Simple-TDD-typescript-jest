import { describe, expect, it } from "@jest/globals";
import { IdVO } from "./value-objects/id.vo";
import { NameVO } from "./value-objects/name.vo";
import { EmailVO } from "./value-objects/email.vo";
import { Customer } from "./customer.entity";

describe("Customer Entity", () => {
  it("Should create a customer entity", () => {
    const idVO = IdVO.create("1".repeat(36));
    const nameVO = NameVO.create("marcelo");
    const emailVO = EmailVO.create("teste@gmail.com");
    const customerEntity = Customer.create(idVO, nameVO, emailVO);
    expect(customerEntity).toBeInstanceOf(Customer);
  });

  it("Expose id value", () => {
    const idVO = IdVO.create("1".repeat(36));
    const nameVO = NameVO.create("marcelo");
    const emailVO = EmailVO.create("teste@gmail.com");
    const customerEntity = Customer.create(idVO, nameVO, emailVO);
    expect(customerEntity.id).toBe(idVO.value);
  });

  it("Expose name value", () => {
    const idVO = IdVO.create("1".repeat(36));
    const nameVO = NameVO.create("marcelo");
    const emailVO = EmailVO.create("teste@gmail.com");
    const customerEntity = Customer.create(idVO, nameVO, emailVO);
    expect(customerEntity.name).toBe(nameVO.value);
  });

  it("Expose email value", () => {
    const idVO = IdVO.create("1".repeat(36));
    const nameVO = NameVO.create("marcelo");
    const emailVO = EmailVO.create("teste@gmail.com");
    const customerEntity = Customer.create(idVO, nameVO, emailVO);
    expect(customerEntity.email).toBe(emailVO.value);
  });
});
