
import {
  IsInt,
  IsDateString,
  Min,
} from 'class-validator';

export class CreateReservasiDto {
  @IsInt()
  @Min(1)
  destinasiId: number;

  @IsDateString()
  tanggalKunjungan: string;

  @IsInt()
  @Min(1)
  jumlahOrang: number;
}
