
import {
  Body,
  Controller,
  Get,
  Post,
  Param,
  Patch,
  Delete,
  Inject,
  UseGuards,
  Req,
  ParseIntPipe,
} from '@nestjs/common';

import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBody,
  ApiBearerAuth,
} from '@nestjs/swagger';

import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

import { CreateReservasiDto } from './dto/create-reservasi.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

@ApiTags('Reservasi')
@ApiBearerAuth()
@Controller({
  path: 'reservasi',
  version: ['1', '2'],
})
@UseGuards(JwtAuthGuard, RolesGuard)
export class ReservasiController {
  constructor(
    @Inject('RESERVASI_SERVICE')
    private readonly reservasiClient: ClientProxy,
  ) {}

  @Post()
  @Roles('admin', 'wisatawan')
  @ApiOperation({ summary: 'Membuat reservasi wisata' })
  @ApiResponse({ status: 201, description: 'Reservasi berhasil dibuat' })
  @ApiResponse({ status: 401, description: 'Belum login' })
  create(
    @Body() dto: CreateReservasiDto,
    @Req() req: any,
  ) {
    return firstValueFrom(
      this.reservasiClient.send('reservasi.create', {
        dto,
        userId: req.user.userId,
      }),
    );
  }

  @Get()
  @Roles('admin')
  @ApiOperation({ summary: 'Mendapatkan semua reservasi (admin)' })
  @ApiResponse({ status: 200, description: 'Daftar reservasi berhasil diambil' })
  findAll() {
    return firstValueFrom(
      this.reservasiClient.send('reservasi.findAll', {}),
    );
  }

  @Get(':id')
  @Roles('admin', 'wisatawan')
  @ApiOperation({ summary: 'Mendapatkan reservasi berdasarkan ID' })
  findOne(
    @Param('id', ParseIntPipe) id: number,
    @Req() req: any,
  ) {
    return firstValueFrom(
      this.reservasiClient.send('reservasi.findOne', {
        id,
        userId: req.user.userId,
        role: req.user.role,
      }),
    );
  }

  @Patch(':id/status')
  @Roles('admin')
  @ApiOperation({ summary: 'Memperbarui status reservasi (admin)' })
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
  updateStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: { status: string },
  ) {
    return firstValueFrom(
      this.reservasiClient.send('reservasi.updateStatus', {
        id,
        status: body.status,
      }),
    );
  }

  @Delete(':id')
  @Roles('admin')
  @ApiOperation({ summary: 'Menghapus reservasi (admin)' })
  remove(
    @Param('id', ParseIntPipe) id: number,
  ) {
    return firstValueFrom(
      this.reservasiClient.send('reservasi.remove', { id }),
    );
  }
}
