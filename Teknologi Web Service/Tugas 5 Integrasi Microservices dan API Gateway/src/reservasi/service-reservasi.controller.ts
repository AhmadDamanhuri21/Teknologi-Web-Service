
import { Controller } from '@nestjs/common';
import {
  MessagePattern,
  Payload,
} from '@nestjs/microservices';

import { ReservasiService } from './reservasi.service';
import { CreateReservasiDto } from './dto/create-reservasi.dto';

@Controller()
export class ServiceReservasiController {
  constructor(
    private readonly reservasiService: ReservasiService,
  ) {}

  @MessagePattern('reservasi.create')
  create(@Payload() data: CreateReservasiDto) {
    return this.reservasiService.create(data);
  }

  @MessagePattern('reservasi.findAll')
  findAll() {
    return this.reservasiService.findAll();
  }

  @MessagePattern('reservasi.findOne')
  findOne(@Payload() data: { id: number }) {
    return this.reservasiService.findOne(Number(data.id));
  }

  @MessagePattern('reservasi.updateStatus')
  updateStatus(
    @Payload() data: { id: number; status: string },
  ) {
    return this.reservasiService.updateStatus(
      Number(data.id),
      data.status,
    );
  }

  @MessagePattern('reservasi.remove')
  remove(@Payload() data: { id: number }) {
    return this.reservasiService.remove(Number(data.id));
  }
}
