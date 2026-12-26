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
  ApiBearerAuth,
} from '@nestjs/swagger';

import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

import { CreateDestinasiDto } from './dto/create-destinasi.dto';
import { UpdateDestinasiDto } from './dto/update-destinasi.dto';

import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

import { UseGuards } from '@nestjs/common';

@ApiTags('Destinasi')
@ApiBearerAuth()
@Controller({
  path: 'destinasi',
  version: ['1', '2'],
})
export class DestinasiController {
  constructor(
    @Inject('DESTINASI_SERVICE')
    private readonly destinasiClient: ClientProxy,
  ) {}

  @Get()
  @ApiOperation({
    summary: 'Mendapatkan semua destinasi wisata',
  })
  @ApiResponse({
    status: 200,
    description: 'Daftar destinasi berhasil diambil',
  })
  getAllDestinasi() {
    return firstValueFrom(
      this.destinasiClient.send('destinasi.findAll', {}),
    );
  }

  @Get(':id/lengkap')
  @ApiOperation({
    summary: 'Mendapatkan data destinasi beserta ulasan',
  })
  @ApiResponse({
    status: 200,
    description: 'Data destinasi dan ulasan berhasil digabungkan',
  })
  getDestinasiLengkap(@Param('id') id: string) {
    return firstValueFrom(
      this.destinasiClient.send('destinasi.findLengkap', {
        id: Number(id),
      }),
    );
  }

  @Get(':id/ulasan')
  @ApiOperation({
    summary: 'Mendapatkan ulasan destinasi',
  })
  @ApiResponse({
    status: 200,
    description: 'Data ulasan berhasil diambil',
  })
  getUlasan(@Param('id') id: string) {
    return firstValueFrom(
      this.destinasiClient.send('destinasi.findUlasan', {
        id: Number(id),
      }),
    );
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Mendapatkan destinasi berdasarkan ID',
  })
  @ApiResponse({
    status: 200,
    description: 'Data destinasi berhasil diambil',
  })
  @ApiResponse({
    status: 404,
    description: 'Destinasi tidak ditemukan',
  })
  getDestinasiById(@Param('id') id: string) {
    return firstValueFrom(
      this.destinasiClient.send('destinasi.findOne', {
        id: Number(id),
      }),
    );
  }

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @ApiOperation({
    summary: 'Menambahkan destinasi wisata',
  })
  @ApiResponse({
    status: 201,
    description: 'Destinasi berhasil ditambahkan',
  })
  createDestinasi(@Body() dto: CreateDestinasiDto) {
    return firstValueFrom(
      this.destinasiClient.send('destinasi.create', dto),
    );
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @ApiOperation({
    summary: 'Memperbarui destinasi wisata',
  })
  @ApiResponse({
    status: 200,
    description: 'Destinasi berhasil diperbarui',
  })
  @ApiResponse({
    status: 404,
    description: 'Destinasi tidak ditemukan',
  })
  updateDestinasi(
    @Param('id') id: string,
    @Body() dto: UpdateDestinasiDto,
  ) {
    return firstValueFrom(
      this.destinasiClient.send('destinasi.update', {
        id: Number(id),
        ...dto,
      }),
    );
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @ApiOperation({
    summary: 'Menghapus destinasi wisata',
  })
  @ApiResponse({
    status: 200,
    description: 'Destinasi berhasil dihapus',
  })
  @ApiResponse({
    status: 404,
    description: 'Destinasi tidak ditemukan',
  })
  deleteDestinasi(@Param('id') id: string) {
    return firstValueFrom(
      this.destinasiClient.send('destinasi.remove', {
        id: Number(id),
      }),
    );
  }
}