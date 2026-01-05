import { describe, expect, it } from "@jest/globals";
import { CreateCustomerDto } from "@/application/customer/dtos/create-customer.dto";
import { CreateCustomerUseCase } from "./create-custumer.use-case";
import { CustomerRepositoryInterface } from "@/domain/customer/customer.repository.interface";
import { Customer } from "@/domain/customer/customer.entity";

class CustomerRepositoryMock implements CustomerRepositoryInterface {
  async create(customer: Customer): Promise<Customer> {
    return customer;
  }
}

describe("Create customer use case", () => {
  it("Should create a customer", async () => {
    const data: CreateCustomerDto = {
      name: "teste",
      email: "teste@gmail.com",
    };
    const repository = new CustomerRepositoryMock();
    const useCase = new CreateCustomerUseCase(repository);
    const result = await useCase.execute(data);
    expect(result).toEqual(data);
  });
});
