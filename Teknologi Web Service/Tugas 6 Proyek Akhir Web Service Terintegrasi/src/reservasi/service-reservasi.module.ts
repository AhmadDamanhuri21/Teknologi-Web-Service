import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { PrismaModule } from '../prisma/prisma.module';
import { ReservasiService } from './reservasi.service';
import { ServiceReservasiController } from './service-reservasi.controller';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    PrismaModule,
  ],
  controllers: [ServiceReservasiController],
  providers: [ReservasiService],
})
export class ServiceReservasiModule {}
