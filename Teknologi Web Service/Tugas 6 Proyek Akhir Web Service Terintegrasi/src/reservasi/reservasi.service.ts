
import {
  Injectable,
  Logger,
} from '@nestjs/common';
import { RpcException } from '@nestjs/microservices';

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

      const user = await this.prisma.user.findUnique({
        where: { id: userId },
      });

      if (!user) {
        throw new RpcException({
          status: 404,
          message: `Pengguna dengan ID ${userId} tidak ditemukan`,
        });
      }

      const destinasi = await this.prisma.destinasi.findUnique({
        where: { id: dto.destinasiId },
      });

      if (!destinasi) {
        throw new RpcException({
          status: 404,
          message: `Destinasi dengan ID ${dto.destinasiId} tidak ditemukan`,
        });
      }

      const totalHarga = destinasi.hargaTiket * dto.jumlahOrang;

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
        error instanceof Error ? error.stack : String(error),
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
      throw new RpcException({
        status: 404,
        message: `Reservasi dengan ID ${id} tidak ditemukan`,
      });
    }

    if (role !== 'admin' && reservasi.userId !== userId) {
      throw new RpcException({
        status: 403,
        message: 'Anda tidak memiliki akses ke reservasi ini',
      });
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
      throw new RpcException({
        status: 400,
        message: 'Status reservasi tidak valid',
      });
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
