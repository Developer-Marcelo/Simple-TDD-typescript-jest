import { Module } from "@nestjs/common";
import { CustomerRepositoryModule } from "./customer.repository.module";
import { CustomerController } from "@/infrastructure/http/nestjs/controllers/customer/customer.controller";
import { CreateCustomerUseCase } from "@/application/customer/use-cases/create-custumer.use-case";
import { CustomerPersistencePrisma } from "@/infrastructure/prisma/persistence/customer/customer-persistence.repository";

@Module({
  imports: [CustomerRepositoryModule],
  providers: [
    CreateCustomerUseCase,
    {
      provide: "CustomerRepositoryInterface",
      useFactory: () => {
        return new CustomerPersistencePrisma();
      },
    },
  ],
  controllers: [CustomerController],
})
export class CustomerModule {}
