
import {
  IsEmail,
  IsInt,
  IsDateString,
  IsNotEmpty,
  IsString,
  Min,
  MaxLength,
} from 'class-validator';

export class CreateReservasiDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  namaPemesan: string;

  @IsEmail()
  @MaxLength(150)
  email: string;

  @IsInt()
  @Min(1)
  destinasiId: number;

  @IsDateString()
  tanggalKunjungan: string;

  @IsInt()
  @Min(1)
  jumlahOrang: number;
}
