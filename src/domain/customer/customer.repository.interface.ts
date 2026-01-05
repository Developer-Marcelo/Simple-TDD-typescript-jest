import { Customer } from "./customer.entity";

export interface CustomerRepositoryInterface {
  create(customer: Customer): Promise<Customer>;
}
