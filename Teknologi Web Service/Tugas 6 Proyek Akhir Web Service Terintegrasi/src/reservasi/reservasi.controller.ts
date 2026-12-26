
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
  HttpException,
  HttpStatus,
} from '@nestjs/common';

import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBody,
  ApiBearerAuth,
} from '@nestjs/swagger';

import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom, catchError, throwError } from 'rxjs';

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

  private async send<T>(
    pattern: string,
    data: Record<string, any>,
  ): Promise<T> {
    try {
      const response: any = await firstValueFrom(
        this.reservasiClient.send<T>(pattern, data).pipe(
          catchError((error) => {
            const status = Number(error?.status);
            const message =
              error?.message ||
              'Terjadi kesalahan pada Reservasi Service';

            return throwError(
              () =>
                new HttpException(
                  message,
                  status >= 400 && status <= 599
                    ? status
                    : HttpStatus.INTERNAL_SERVER_ERROR,
                ),
            );
          }),
        ),
      );

      if (response?.__rpcError === true) {
        throw new HttpException(
          response.message,
          response.statusCode >= 400 &&
          response.statusCode <= 599
            ? response.statusCode
            : HttpStatus.INTERNAL_SERVER_ERROR,
        );
      }

      return response as T;
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }

      throw new HttpException(
        'Terjadi kesalahan komunikasi dengan Reservasi Service',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Post()
  @Roles('admin', 'wisatawan')
  @ApiOperation({ summary: 'Membuat reservasi wisata' })
  @ApiResponse({ status: 201, description: 'Reservasi berhasil dibuat' })
  @ApiResponse({ status: 401, description: 'Belum login' })
  create(
    @Body() dto: CreateReservasiDto,
    @Req() req: any,
  ) {
    return this.send(
      'reservasi.create',
      {
        dto,
        userId: req.user.userId,
      },
    );
  }

  @Get()
  @Roles('admin')
  @ApiOperation({ summary: 'Mendapatkan semua reservasi (admin)' })
  @ApiResponse({ status: 200, description: 'Daftar reservasi berhasil diambil' })
  findAll() {
    return this.send(
      'reservasi.findAll',
      {},
    );
  }

  @Get(':id')
  @Roles('admin', 'wisatawan')
  @ApiOperation({ summary: 'Mendapatkan reservasi berdasarkan ID' })
  findOne(
    @Param('id', ParseIntPipe) id: number,
    @Req() req: any,
  ) {
    return this.send(
      'reservasi.findOne',
      {
        id,
        userId: req.user.userId,
        role: req.user.role,
      },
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
    return this.send(
      'reservasi.updateStatus',
      {
        id,
        status: body.status,
      },
    );
  }

  @Delete(':id')
  @Roles('admin')
  @ApiOperation({ summary: 'Menghapus reservasi (admin)' })
  remove(
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.send(
      'reservasi.remove',
      { id },
    );
  }
}
