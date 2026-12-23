
import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { CreateReservasiDto } from './dto/create-reservasi.dto';

@Injectable()
export class ReservasiService {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  async create(dto: CreateReservasiDto) {
    const destinasi = await this.prisma.destinasi.findUnique({
      where: { id: dto.destinasiId },
    });

    if (!destinasi) {
      throw new NotFoundException(
        `Destinasi dengan ID ${dto.destinasiId} tidak ditemukan`,
      );
    }

    const totalHarga = destinasi.hargaTiket * dto.jumlahOrang;

    return this.prisma.reservasi.create({
      data: {
        namaPemesan: dto.namaPemesan,
        email: dto.email,
        destinasiId: dto.destinasiId,
        tanggalKunjungan: new Date(dto.tanggalKunjungan),
        jumlahOrang: dto.jumlahOrang,
        totalHarga,
      },
    });
  }

  async findAll() {
    return this.prisma.reservasi.findMany({
      orderBy: {
        id: 'desc',
      },
    });
  }

  async findOne(id: number) {
    const reservasi = await this.prisma.reservasi.findUnique({
      where: { id },
    });

    if (!reservasi) {
      throw new NotFoundException(
        `Reservasi dengan ID ${id} tidak ditemukan`,
      );
    }

    return reservasi;
  }

  async updateStatus(id: number, status: string) {
    await this.findOne(id);

    return this.prisma.reservasi.update({
      where: { id },
      data: { status },
    });
  }

  async remove(id: number) {
    await this.findOne(id);

    return this.prisma.reservasi.delete({
      where: { id },
    });
  }
}
