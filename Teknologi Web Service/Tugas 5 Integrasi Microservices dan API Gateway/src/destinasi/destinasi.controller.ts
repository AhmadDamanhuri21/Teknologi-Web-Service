
import {
  Body,
  Controller,
  Get,
  Post,
  Param,
  Patch,
  Delete,
  UseGuards,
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

interface Ulasan {
  nama: string;
  rating: number;
  komentar: string;
}

@ApiTags('Destinasi')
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
  @ApiOperation({ summary: 'Mendapatkan semua destinasi wisata' })
  @ApiResponse({ status: 200, description: 'Daftar destinasi berhasil diambil' })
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
  async getDestinasiLengkap(@Param('id') id: string) {
    const destinasiId = Number(id);

    const destinasi = await firstValueFrom(
      this.destinasiClient.send('destinasi.findOne', {
        id: destinasiId,
      }),
    );

    const dataUlasan = await this.getUlasanData(destinasiId);

    return {
      destinasi,
      ulasan: dataUlasan,
    };
  }

  @Get(':id/ulasan')
  @ApiOperation({
    summary: 'Mendapatkan ulasan contoh berdasarkan destinasi',
  })
  @ApiResponse({ status: 200, description: 'Data ulasan berhasil diambil' })
  async getUlasan(@Param('id') id: string) {
    const destinasiId = Number(id);

    await firstValueFrom(
      this.destinasiClient.send('destinasi.findOne', {
        id: destinasiId,
      }),
    );

    return {
      destinasiId,
      ulasan: this.getUlasanDataStatis(destinasiId),
    };
  }

  private async getUlasanData(destinasiId: number): Promise<Ulasan[]> {
    return this.getUlasanDataStatis(destinasiId);
  }

  private getUlasanDataStatis(destinasiId: number): Ulasan[] {
    const ulasanPerDestinasi: Record<number, Ulasan[]> = {
      3: [
        {
          nama: 'Ahmad',
          rating: 5,
          komentar: 'Pantai Tanjung Aan sangat indah dan bersih.',
        },
        {
          nama: 'Budi',
          rating: 4,
          komentar: 'Pemandangannya bagus untuk menikmati matahari.',
        },
      ],
      6: [
        {
          nama: 'Siti',
          rating: 5,
          komentar: 'Pantainya indah dan cocok untuk liburan.',
        },
        {
          nama: 'Rizky',
          rating: 4,
          komentar: 'Suasananya menyenangkan bersama keluarga.',
        },
      ],
      7: [
        {
          nama: 'Dewi',
          rating: 5,
          komentar: 'Pasir putihnya cantik dan pemandangannya memukau.',
        },
        {
          nama: 'Andi',
          rating: 4,
          komentar: 'Tempat yang menarik untuk bermain di pantai.',
        },
      ],
      8: [
        {
          nama: 'Fajar',
          rating: 5,
          komentar: 'Pemandangan laut dari Bukit Merese luar biasa.',
        },
        {
          nama: 'Nadia',
          rating: 5,
          komentar: 'Tempat yang bagus untuk menikmati matahari terbenam.',
        },
      ],
      9: [
        {
          nama: 'Putri',
          rating: 5,
          komentar: 'Budaya dan rumah adat Sasak sangat menarik.',
        },
        {
          nama: 'Rian',
          rating: 4,
          komentar: 'Pengalaman yang bagus untuk mengenal budaya lokal.',
        },
      ],
      10: [
        {
          nama: 'Dina',
          rating: 5,
          komentar: 'Air terjunnya unik dan suasana alamnya menyegarkan.',
        },
        {
          nama: 'Agus',
          rating: 4,
          komentar: 'Pemandangan alamnya indah dan cocok untuk berwisata.',
        },
      ],
    };

    return ulasanPerDestinasi[destinasiId] ?? [];
  }

  @Get(':id')
  @ApiOperation({ summary: 'Mendapatkan destinasi berdasarkan ID' })
  @ApiResponse({ status: 200, description: 'Data destinasi berhasil diambil' })
  @ApiResponse({ status: 404, description: 'Destinasi tidak ditemukan' })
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
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Menambahkan destinasi wisata' })
  @ApiResponse({ status: 201, description: 'Destinasi berhasil ditambahkan' })
  createDestinasi(@Body() createDestinasiDto: CreateDestinasiDto) {
    return firstValueFrom(
      this.destinasiClient.send('destinasi.create', createDestinasiDto),
    );
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Memperbarui destinasi wisata' })
  @ApiResponse({ status: 200, description: 'Destinasi berhasil diperbarui' })
  @ApiResponse({ status: 404, description: 'Destinasi tidak ditemukan' })
  updateDestinasi(
    @Param('id') id: string,
    @Body() updateDestinasiDto: UpdateDestinasiDto,
  ) {
    return firstValueFrom(
      this.destinasiClient.send('destinasi.update', {
        id: Number(id),
        updateDestinasiDto,
      }),
    );
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Menghapus destinasi wisata' })
  @ApiResponse({ status: 200, description: 'Destinasi berhasil dihapus' })
  @ApiResponse({ status: 404, description: 'Destinasi tidak ditemukan' })
  deleteDestinasi(@Param('id') id: string) {
    return firstValueFrom(
      this.destinasiClient.send('destinasi.remove', {
        id: Number(id),
      }),
    );
  }
}
