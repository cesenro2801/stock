import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,          // elimina propiedades que no están en el DTO
    forbidNonWhitelisted: true, // lanza error si llega propiedad no permitida
    transform: true           // transforma automáticamente tipos con class-transformer
  }));
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
