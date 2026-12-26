
import 'dotenv/config';

import { NestFactory } from '@nestjs/core';
import {
  MicroserviceOptions,
  Transport,
} from '@nestjs/microservices';

import { ServiceReservasiModule } from './reservasi/service-reservasi.module';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    ServiceReservasiModule,
    {
      transport: Transport.TCP,
      options: {
        host: '0.0.0.0',
        port: 5002,
      },
    },
  );

  await app.listen();

  console.log('Service Reservasi berjalan pada port TCP 5002');
}

void bootstrap();
