
import { Field, Float, Int, ObjectType, ArgsType } from '@nestjs/graphql';

@ObjectType()
export class UlasanType {
  @Field(() => Int)
  rating: number;

  @Field()
  komentar: string;
}

@ObjectType()
export class FasilitasType {
  @Field()
  namaFasilitas: string;
}

@ObjectType()
export class DestinasiType {
  @Field(() => Int)
  id: number;

  @Field()
  nama: string;

  @Field()
  kategori: string;

  @Field()
  lokasi: string;

  @Field()
  deskripsi: string;

  @Field(() => Int)
  hargaTiket: number;

  @Field(() => Float)
  ratingRata: number;

  @Field(() => [UlasanType])
  ulasan: UlasanType[];

  @Field(() => [FasilitasType])
  fasilitas: FasilitasType[];
}
