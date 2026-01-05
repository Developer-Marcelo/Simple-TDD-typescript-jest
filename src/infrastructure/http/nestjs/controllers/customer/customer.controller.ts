import { CreateCustomerDto } from "@/application/customer/dtos/create-customer.dto";
import { CreateCustomerUseCase } from "@/application/customer/use-cases/create-custumer.use-case";
import { Body, Controller, HttpException, Post } from "@nestjs/common";

@Controller("customer")
export class CustomerController {
  constructor(private readonly createCustomerUseCase: CreateCustomerUseCase) {}

  @Post()
  async create(@Body() data: CreateCustomerDto) {
    try {
      return await this.createCustomerUseCase.execute(data);
    } catch (error) {
      throw new HttpException((error as Error).message, 400);
    }
  }
}
