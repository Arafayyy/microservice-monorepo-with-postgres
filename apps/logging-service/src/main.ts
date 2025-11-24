import { NestFactory } from '@nestjs/core';
import { LoggingServiceModule } from './logging-service.module';

async function bootstrap() {
  const app = await NestFactory.create(LoggingServiceModule);
  await app.listen(3002, () => {
    console.log('Logging service is running on port 3002');
  });
}
bootstrap();
