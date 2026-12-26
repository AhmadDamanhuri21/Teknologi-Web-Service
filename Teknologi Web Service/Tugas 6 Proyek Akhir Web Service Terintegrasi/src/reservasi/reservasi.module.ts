import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';

import { ReservasiController } from './reservasi.controller';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [
    AuthModule,
    ClientsModule.register([
      {
        name: 'RESERVASI_SERVICE',
        transport: Transport.TCP,
        options: {
          host: process.env.SERVICE_RESERVASI_HOST || 'localhost',
          port: Number(process.env.SERVICE_RESERVASI_PORT) || 5002,
        },
      },
    ]),
  ],
  controllers: [ReservasiController],
})
export class ReservasiModule {}
