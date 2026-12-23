
import 'dotenv/config';

import { NestFactory } from '@nestjs/core';
import {
  MicroserviceOptions,
  Transport,
} from '@nestjs/microservices';

import { ServiceDestinasiModule } from './service-destinasi.module';

async function bootstrap() {
  const app =
    await NestFactory.createMicroservice<MicroserviceOptions>(
      ServiceDestinasiModule,
      {
        transport: Transport.TCP,
        options: {
          host: '0.0.0.0',
          port: 5001,
        },
      },
    );

  await app.listen();

  console.log('Service Destinasi berjalan pada port TCP 5001');
}

void bootstrap();
