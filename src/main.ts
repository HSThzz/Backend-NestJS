import { NestFactory } from '@nestjs/core';
import { AppModule } from './app/app.module';

async function servidor() {
  const app = await NestFactory.create(AppModule);
  await app.listen(process.env.PORT ?? 3000);
}
servidor();
