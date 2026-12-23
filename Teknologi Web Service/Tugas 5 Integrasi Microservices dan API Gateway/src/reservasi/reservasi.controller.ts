
import {
  Body,
  Controller,
  Get,
  Post,
  Param,
  Patch,
  Delete,
  Inject,
} from '@nestjs/common';

import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBody,
} from '@nestjs/swagger';

import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

import { CreateReservasiDto } from './dto/create-reservasi.dto';

@ApiTags('Reservasi')
@Controller('reservasi')
export class ReservasiController {
  constructor(
    @Inject('RESERVASI_SERVICE')
    private readonly reservasiClient: ClientProxy,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Membuat reservasi wisata' })
  @ApiResponse({ status: 201, description: 'Reservasi berhasil dibuat' })
  @ApiResponse({ status: 404, description: 'Destinasi tidak ditemukan' })
  create(@Body() dto: CreateReservasiDto) {
    return firstValueFrom(
      this.reservasiClient.send('reservasi.create', dto),
    );
  }

  @Get()
  @ApiOperation({ summary: 'Mendapatkan semua reservasi' })
  @ApiResponse({ status: 200, description: 'Daftar reservasi berhasil diambil' })
  findAll() {
    return firstValueFrom(
      this.reservasiClient.send('reservasi.findAll', {}),
    );
  }

  @Get(':id')
  @ApiOperation({ summary: 'Mendapatkan reservasi berdasarkan ID' })
  @ApiResponse({ status: 200, description: 'Data reservasi berhasil diambil' })
  @ApiResponse({ status: 404, description: 'Reservasi tidak ditemukan' })
  findOne(@Param('id') id: string) {
    return firstValueFrom(
      this.reservasiClient.send('reservasi.findOne', {
        id: Number(id),
      }),
    );
  }

  @Patch(':id/status')
  @ApiOperation({ summary: 'Memperbarui status reservasi' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        status: {
          type: 'string',
          example: 'dikonfirmasi',
        },
      },
      required: ['status'],
    },
  })
  @ApiResponse({ status: 200, description: 'Status reservasi berhasil diperbarui' })
  updateStatus(
    @Param('id') id: string,
    @Body() body: { status: string },
  ) {
    return firstValueFrom(
      this.reservasiClient.send('reservasi.updateStatus', {
        id: Number(id),
        status: body.status,
      }),
    );
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Menghapus reservasi' })
  @ApiResponse({ status: 200, description: 'Reservasi berhasil dihapus' })
  remove(@Param('id') id: string) {
    return firstValueFrom(
      this.reservasiClient.send('reservasi.remove', {
        id: Number(id),
      }),
    );
  }
}
