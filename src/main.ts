import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // allow origin from frontend
  app.enableCors();

  /*
  app.enableCors({
    origin: 'http://localhost:8081',
  });
  */

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
