import { describe, expect, it } from "@jest/globals";
import { CreateCustomerDto } from "../dtos/create-customer.dto";
import { CreateCustomerMapper } from "./create-customer.mapper";
import { Customer } from "@/domain/customer/customer.entity";
import { IdVO } from "@/domain/customer/value-objects/id.vo";
import { NameVO } from "@/domain/customer/value-objects/name.vo";
import { EmailVO } from "@/domain/customer/value-objects/email.vo";

describe("Create Customer Mapper", () => {
  it("Should create mapper ToDomain", () => {
    const data: CreateCustomerDto = {
      name: "marcelo",
      email: "teste@gmail.com",
    };
    const mapper = CreateCustomerMapper.toDomain(data);
    expect(mapper).toBeInstanceOf(Customer);
  });

  it("Should instantiate mapper", () => {
    const mapper = new (CreateCustomerMapper as any)();
    expect(mapper).toBeInstanceOf(CreateCustomerMapper);
  });

  it("Should create mapper toDto", () => {
    const idVO = IdVO.create("1".repeat(36));
    const nameVO = NameVO.create("marcelo");
    const emailVO = EmailVO.create("teste@gmail.com");
    const customerEntity = Customer.create(idVO, nameVO, emailVO);
    const mapper = CreateCustomerMapper.toDto(customerEntity);
    expect(mapper).toEqual({
      name: nameVO.value,
      email: emailVO.value,
    });
  });

  it("Should create mapper toPersistence", () => {
    const idVO = IdVO.create("1".repeat(36));
    const nameVO = NameVO.create("marcelo");
    const emailVO = EmailVO.create("teste@gmail.com");
    const customerEntity = Customer.create(idVO, nameVO, emailVO);
    const mapper = CreateCustomerMapper.toPersistence(customerEntity);
    expect(mapper).toEqual({
      id: idVO.value,
      name: nameVO.value,
      email: emailVO.value,
    });
  });
});
