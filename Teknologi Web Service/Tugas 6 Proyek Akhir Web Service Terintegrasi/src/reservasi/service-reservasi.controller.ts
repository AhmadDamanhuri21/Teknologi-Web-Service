
import { Controller, Logger } from '@nestjs/common';
import {
  MessagePattern,
  Payload,
} from '@nestjs/microservices';

import { ReservasiService } from './reservasi.service';
import { CreateReservasiDto } from './dto/create-reservasi.dto';
import { RpcException } from '@nestjs/microservices';

@Controller()
export class ServiceReservasiController {
  private readonly logger = new Logger(ServiceReservasiController.name);

  constructor(
    private readonly reservasiService: ReservasiService,
  ) {}

  @MessagePattern('reservasi.create')
  create(
    @Payload() data: {
      dto: CreateReservasiDto;
      userId: number;
    },
  ) {
    this.logger.log(
      `Pesan reservasi.create diterima: ${JSON.stringify(data)}`,
    );

    return this.reservasiService.create(
      data.dto,
      Number(data.userId),
    );
  }

  @MessagePattern('reservasi.findAll')
  findAll() {
    this.logger.log('Pesan reservasi.findAll diterima');
    return this.reservasiService.findAll();
  }

  @MessagePattern('reservasi.findOne')
async findOne(
  @Payload() data: {
    id: number;
    userId: number;
    role: string;
  },
) {
  this.logger.log(
    `Pesan reservasi.findOne diterima: ${JSON.stringify(data)}`,
  );

  try {
    return await this.reservasiService.findOne(
      Number(data.id),
      Number(data.userId),
      data.role,
    );
  } catch (error) {
    const rpcError =
      error instanceof RpcException ? error.getError() : null;

    const statusCode =
      typeof rpcError === 'object' && rpcError !== null
        ? Number((rpcError as any).status)
        : 500;

    const message =
      typeof rpcError === 'object' && rpcError !== null
        ? String((rpcError as any).message)
        : 'Terjadi kesalahan pada Service Reservasi';

    return {
      __rpcError: true,
      statusCode,
      message,
    };
  }
}

  @MessagePattern('reservasi.updateStatus')
  updateStatus(
    @Payload() data: {
      id: number;
      status: string;
    },
  ) {
    this.logger.log(
      `Pesan reservasi.updateStatus diterima: ${JSON.stringify(data)}`,
    );

    return this.reservasiService.updateStatus(
      Number(data.id),
      data.status,
    );
  }

  @MessagePattern('reservasi.remove')
  remove(@Payload() data: { id: number }) {
    this.logger.log(
      `Pesan reservasi.remove diterima: ${JSON.stringify(data)}`,
    );

    return this.reservasiService.remove(Number(data.id));
  }
}
