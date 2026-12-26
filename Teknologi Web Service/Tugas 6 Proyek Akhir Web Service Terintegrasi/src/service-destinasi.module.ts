import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { PrismaModule } from './prisma/prisma.module';
import { DestinasiService } from './destinasi/destinasi.service';
import { ServiceDestinasiController } from './service-destinasi.controller';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    PrismaModule,
  ],
  controllers: [ServiceDestinasiController],
  providers: [DestinasiService],
})
export class ServiceDestinasiModule {}
