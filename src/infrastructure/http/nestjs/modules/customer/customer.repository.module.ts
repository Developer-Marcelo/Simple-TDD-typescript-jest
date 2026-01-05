import { CreateCustomerUseCase } from "@/application/customer/use-cases/create-custumer.use-case";
import { CustomerPersistencePrisma } from "@/infrastructure/prisma/persistence/customer/customer-persistence.repository";
import { Module } from "@nestjs/common";

const providers = [CreateCustomerUseCase].map((useCase) => ({
  provide: useCase,
  useFactory: (orm: CustomerPersistencePrisma) => {
    return new useCase(orm);
  },
  inject: ["CustomerRepositoryInterface"],
}));

@Module({
  imports: [],
  providers: [
    ...providers,
    {
      provide: "CustomerRepositoryInterface",
      useFactory: () => {
        return new CustomerPersistencePrisma();
      },
    },
  ],
  exports: [...providers],
})
export class CustomerRepositoryModule {}
