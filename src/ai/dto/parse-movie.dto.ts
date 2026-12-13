import { IsNotEmpty, IsString, MaxLength, MinLength } from 'class-validator';

export class ParseMovieDto {
  @IsString()
  @IsNotEmpty({ message: 'Teks deskripsi tidak boleh kosong' })
  @MinLength(5, { message: 'Teks minimal 5 karakter' })
  @MaxLength(500, { message: 'Teks maksimal 500 karakter' })
  text: string;
}