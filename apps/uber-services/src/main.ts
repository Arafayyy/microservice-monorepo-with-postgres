import { NestFactory } from '@nestjs/core';
import { DataSource } from 'typeorm';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  try {
    const dataSource = app.get(DataSource);
    if (dataSource.isInitialized) {
      console.log('Database connection established');
    } else {
      console.warn('Database connection not initialized yet');
    }
  } catch (error) {
    console.warn('Database connection unavailable:', error);
  }

  await app.listen(3000, () => {
    console.log('Uber services is running on port 3000');
  });
}
bootstrap();
