import { Customer } from "@/domain/customer/customer.entity";
import { CustomerRepositoryInterface } from "@/domain/customer/customer.repository.interface";
import { CustomerRecord } from "./customer-persistence.model";

export class CustomerPersistencePrisma implements CustomerRepositoryInterface {
  async create(customer: Customer): Promise<Customer> {
    const persistence: CustomerRecord = {
      id: customer.id,
      name: customer.name,
      email: customer.email,
    };
    console.log(persistence);
    console.log("Usuario inserido");
    return customer;
  }
}
