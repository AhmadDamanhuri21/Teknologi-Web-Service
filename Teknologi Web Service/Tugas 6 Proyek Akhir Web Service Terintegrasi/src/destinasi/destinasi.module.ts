
import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { PassportModule } from '@nestjs/passport';

import { DestinasiController } from './destinasi.controller';
import { DestinasiService } from './destinasi.service';
import { DestinasiResolver } from '../graphql/destinasi.resolver';
import { PrismaModule } from '../prisma/prisma.module';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [
    PrismaModule,
    AuthModule,
    PassportModule.register({}),
    ClientsModule.register([
      {
        name: 'DESTINASI_SERVICE',
        transport: Transport.TCP,
        options: {
          host: process.env.SERVICE_DESTINASI_HOST || 'localhost',
          port: Number(process.env.SERVICE_DESTINASI_PORT) || 5001,
        },
      },
    ]),
  ],
  controllers: [DestinasiController],
  providers: [
    DestinasiService,
    DestinasiResolver,
  ],
})
export class DestinasiModule {}
