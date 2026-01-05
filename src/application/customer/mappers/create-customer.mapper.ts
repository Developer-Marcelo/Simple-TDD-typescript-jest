import { Customer } from "@/domain/customer/customer.entity";
import { CreateCustomerDto } from "../dtos/create-customer.dto";
import { NameVO } from "@/domain/customer/value-objects/name.vo";
import { EmailVO } from "@/domain/customer/value-objects/email.vo";
import { IdVO } from "@/domain/customer/value-objects/id.vo";
import { uuidv7 } from "uuidv7";
import { CustomerRecord } from "@/infrastructure/prisma/persistence/customer/customer-persistence.model";

export class CreateCustomerMapper {
  private constructor() {}

  public static toDomain(data: CreateCustomerDto): Customer {
    const idVO = IdVO.create(uuidv7().toString());
    const nameVO = NameVO.create(data.name);
    const emailVO = EmailVO.create(data.email);
    return Customer.create(idVO, nameVO, emailVO);
  }

  public static toDto(customer: Customer): CreateCustomerDto {
    const output: CreateCustomerDto = {
      name: customer.name,
      email: customer.email,
    };
    return output;
  }

  public static toPersistence(customer: Customer): CustomerRecord {
    const output: CustomerRecord = {
      id: customer.id,
      name: customer.name,
      email: customer.email,
    };
    return output;
  }
}
