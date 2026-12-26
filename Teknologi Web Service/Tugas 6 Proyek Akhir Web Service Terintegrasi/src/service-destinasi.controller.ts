import {
  Controller,
} from '@nestjs/common';

import {
  MessagePattern,
  Payload,
  RpcException,
} from '@nestjs/microservices';

import {
  NotFoundException,
} from '@nestjs/common';

import { DestinasiService } from './destinasi/destinasi.service';
import { CreateDestinasiDto } from './destinasi/dto/create-destinasi.dto';
import { UpdateDestinasiDto } from './destinasi/dto/update-destinasi.dto';

@Controller()
export class ServiceDestinasiController {
  constructor(
    private readonly destinasiService: DestinasiService,
  ) {}

  private async handleRequest<T>(operation: () => Promise<T>): Promise<T> {
    try {
      return await operation();
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw new RpcException({
          statusCode: 404,
          message: error.message,
        });
      }

      throw new RpcException({
        statusCode: 500,
        message: 'Internal server error',
      });
    }
  }

  @MessagePattern('destinasi.findAll')
  findAll() {
    return this.handleRequest(() =>
      this.destinasiService.findAll(),
    );
  }

  @MessagePattern('destinasi.findByKategori')
  findByKategori(@Payload() kategori: string) {
    return this.handleRequest(() =>
      this.destinasiService.findByKategori(kategori),
    );
  }

  @MessagePattern('destinasi.findOne')
  findOne(@Payload() data: { id: number }) {
    return this.handleRequest(() =>
      this.destinasiService.findOne(Number(data.id)),
    );
  }

  @MessagePattern('destinasi.create')
  create(@Payload() data: CreateDestinasiDto) {
    return this.handleRequest(() =>
      this.destinasiService.create(data),
    );
  }

  @MessagePattern('destinasi.update')
  update(
    @Payload() data: {
      id: number;
      updateDestinasiDto: UpdateDestinasiDto;
    },
  ) {
    return this.handleRequest(() =>
      this.destinasiService.update(
        Number(data.id),
        data.updateDestinasiDto,
      ),
    );
  }

  @MessagePattern('destinasi.remove')
  remove(@Payload() data: { id: number }) {
    return this.handleRequest(() =>
      this.destinasiService.remove(Number(data.id)),
    );
  }
}
