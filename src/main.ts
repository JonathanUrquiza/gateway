import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger, ValidationPipe } from '@nestjs/common';
import { enviromentVariables } from './config';

async function main() {
  const logger = new Logger('gateway');
  const app = await NestFactory.create(AppModule);

  app.setGlobalPrefix('api');
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
  }));

  await app.listen(enviromentVariables.port);
  logger.log(`Gateway is running on: ${await app.getUrl()}`);
  
}
main();
