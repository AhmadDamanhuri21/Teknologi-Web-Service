
import { UseGuards } from '@nestjs/common';

import {
  Args,
  Float,
  Int,
  Mutation,
  Query,
  Resolver,
  ResolveField,
  Parent,
} from '@nestjs/graphql';

import {
  DestinasiType,
  UlasanType,
  FasilitasType,
} from './destinasi.type';

import { DestinasiService } from '../destinasi/destinasi.service';
import { CreateDestinasiDto } from '../destinasi/dto/create-destinasi.dto';
import { UpdateDestinasiDto } from '../destinasi/dto/update-destinasi.dto';

import { GqlJwtRolesGuard } from '../auth/gql-jwt-roles.guard';
import { Roles } from '../auth/roles.decorator';

@Resolver(() => DestinasiType)
export class DestinasiResolver {
  constructor(
    private readonly destinasiService: DestinasiService,
  ) {}

  @Query(() => [DestinasiType], { name: 'destinasi' })
  findAll() {
    return this.destinasiService.findAll();
  }

  @Query(() => DestinasiType, { name: 'destinasiById' })
  findOne(@Args('id', { type: () => Int }) id: number) {
    return this.destinasiService.findOne(id);
  }

  @Query(() => [DestinasiType], { name: 'cariDestinasi' })
  cariDestinasi(@Args('kategori') kategori: string) {
    return this.destinasiService.findByKategori(kategori);
  }

  @Mutation(() => DestinasiType, { name: 'createDestinasi' })
  @UseGuards(GqlJwtRolesGuard)
  @Roles('admin')
  createDestinasi(
    @Args('nama') nama: string,
    @Args('kategori') kategori: string,
    @Args('lokasi') lokasi: string,
    @Args('deskripsi') deskripsi: string,
    @Args('hargaTiket', { type: () => Int }) hargaTiket: number,
    @Args('ratingRata', { type: () => Float }) ratingRata: number,
  ) {
    const data: CreateDestinasiDto = {
      nama,
      kategori,
      lokasi,
      deskripsi,
      hargaTiket,
      ratingRata,
    };

    return this.destinasiService.create(data);
  }

  @Mutation(() => DestinasiType, { name: 'updateDestinasi' })
  @UseGuards(GqlJwtRolesGuard)
  @Roles('admin')
  updateDestinasi(
    @Args('id', { type: () => Int }) id: number,
    @Args('nama', { nullable: true }) nama?: string,
    @Args('kategori', { nullable: true }) kategori?: string,
    @Args('lokasi', { nullable: true }) lokasi?: string,
    @Args('deskripsi', { nullable: true }) deskripsi?: string,
    @Args('hargaTiket', { type: () => Int, nullable: true })
    hargaTiket?: number,
    @Args('ratingRata', { type: () => Float, nullable: true })
    ratingRata?: number,
  ) {
    const data: UpdateDestinasiDto = {};

    if (nama !== undefined) data.nama = nama;
    if (kategori !== undefined) data.kategori = kategori;
    if (lokasi !== undefined) data.lokasi = lokasi;
    if (deskripsi !== undefined) data.deskripsi = deskripsi;
    if (hargaTiket !== undefined) data.hargaTiket = hargaTiket;
    if (ratingRata !== undefined) data.ratingRata = ratingRata;

    return this.destinasiService.update(id, data);
  }

  @Mutation(() => DestinasiType, { name: 'deleteDestinasi' })
  @UseGuards(GqlJwtRolesGuard)
  @Roles('admin')
  deleteDestinasi(@Args('id', { type: () => Int }) id: number) {
    return this.destinasiService.remove(id);
  }

  @ResolveField(() => [UlasanType])
  ulasan(
    @Parent() destinasi: DestinasiType,
    @Args('batas', { type: () => Int, nullable: true }) batas?: number,
  ) {
    const data: Record<number, UlasanType[]> = {
      3: [
        { rating: 5, komentar: 'Air terjunnya indah dan sejuk.' },
        { rating: 4, komentar: 'Tempatnya bagus untuk berlibur.' },
      ],
      6: [
        { rating: 5, komentar: 'Pantainya indah.' },
        { rating: 4, komentar: 'Pemandangannya bagus.' },
        { rating: 5, komentar: 'Cocok untuk liburan.' },
      ],
      7: [
        { rating: 5, komentar: 'Pasirnya bersih dan pemandangannya indah.' },
      ],
    };

    const ulasan = data[destinasi.id] ?? [];
    return batas === undefined ? ulasan : ulasan.slice(0, batas);
  }

  @ResolveField(() => [FasilitasType])
  fasilitas(@Parent() destinasi: DestinasiType) {
    const data: Record<number, FasilitasType[]> = {
      3: [
        { namaFasilitas: 'Area parkir' },
        { namaFasilitas: 'Jalur trekking' },
      ],
      6: [
        { namaFasilitas: 'Area parkir' },
        { namaFasilitas: 'Toilet' },
        { namaFasilitas: 'Warung makan' },
      ],
      7: [
        { namaFasilitas: 'Area parkir' },
        { namaFasilitas: 'Warung makan' },
      ],
    };

    return data[destinasi.id] ?? [];
  }
}
