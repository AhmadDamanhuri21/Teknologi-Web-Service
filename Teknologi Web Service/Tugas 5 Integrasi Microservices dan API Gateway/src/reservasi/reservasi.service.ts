import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  BadRequestException,
  Logger,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { CreateReservasiDto } from './dto/create-reservasi.dto';

@Injectable()
export class ReservasiService {
  private readonly logger = new Logger(ReservasiService.name);

  constructor(
    private readonly prisma: PrismaService,
  ) {}

  async create(dto: CreateReservasiDto, userId: number) {
    try {
      this.logger.log(
        `Membuat reservasi: userId=${userId}, destinasiId=${dto.destinasiId}`,
      );

      this.logger.log('Memeriksa data pengguna');

      const user = await this.prisma.user.findUnique({
        where: { id: userId },
      });

      if (!user) {
        throw new NotFoundException(
          `Pengguna dengan ID ${userId} tidak ditemukan`,
        );
      }

      this.logger.log(`Pengguna ditemukan: ${user.email}`);
      this.logger.log('Memeriksa data destinasi');

      const destinasi = await this.prisma.destinasi.findUnique({
        where: { id: dto.destinasiId },
      });

      if (!destinasi) {
        throw new NotFoundException(
          `Destinasi dengan ID ${dto.destinasiId} tidak ditemukan`,
        );
      }

      this.logger.log(`Destinasi ditemukan: ${destinasi.nama}`);

      const totalHarga = destinasi.hargaTiket * dto.jumlahOrang;

      this.logger.log(
        `Menyimpan reservasi. Total harga: ${totalHarga}`,
      );

      const reservasi = await this.prisma.reservasi.create({
        data: {
          namaPemesan: user.nama,
          email: user.email,
          destinasiId: dto.destinasiId,
          userId: user.id,
          tanggalKunjungan: new Date(dto.tanggalKunjungan),
          jumlahOrang: dto.jumlahOrang,
          totalHarga,
        },
      });

      this.logger.log(
        `Reservasi berhasil dibuat dengan ID ${reservasi.id}`,
      );

      return reservasi;
    } catch (error) {
      this.logger.error(
        'Gagal membuat reservasi',
        error instanceof Error
          ? error.stack
          : String(error),
      );

      throw error;
    }
  }

  async findAll() {
    return this.prisma.reservasi.findMany({
      orderBy: {
        id: 'desc',
      },
    });
  }

  async findOne(id: number, userId: number, role: string) {
    const reservasi = await this.prisma.reservasi.findUnique({
      where: { id },
    });

    if (!reservasi) {
      throw new NotFoundException(
        `Reservasi dengan ID ${id} tidak ditemukan`,
      );
    }

    if (role !== 'admin' && reservasi.userId !== userId) {
      throw new ForbiddenException(
        'Anda tidak memiliki akses ke reservasi ini',
      );
    }

    return reservasi;
  }

  async updateStatus(id: number, status: string) {
    const allowedStatus = [
      'menunggu',
      'dikonfirmasi',
      'dibatalkan',
      'selesai',
    ];

    if (!allowedStatus.includes(status)) {
      throw new BadRequestException(
        'Status reservasi tidak valid',
      );
    }

    await this.findOne(id, 0, 'admin');

    return this.prisma.reservasi.update({
      where: { id },
      data: { status },
    });
  }

  async remove(id: number) {
    await this.findOne(id, 0, 'admin');

    return this.prisma.reservasi.delete({
      where: { id },
    });
  }
}
