import { CustomerRepositoryInterface } from "@/domain/customer/customer.repository.interface";
import { CreateCustomerDto } from "@/application/customer/dtos/create-customer.dto";
import { CreateCustomerMapper } from "../mappers/create-customer.mapper";
import { Inject } from "@nestjs/common";

export class CreateCustomerUseCase {
  constructor(
    @Inject("CustomerRepositoryInterface")
    private readonly customerRepositoryInterface: CustomerRepositoryInterface
  ) {}

  async execute(data: CreateCustomerDto): Promise<CreateCustomerDto> {
    const customer = CreateCustomerMapper.toDomain(data);
    const persistence = await this.customerRepositoryInterface.create(customer);
    const output = CreateCustomerMapper.toDto(persistence);
    return output;
  }
}
