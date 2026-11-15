import { IsIn, IsNumber, IsOptional, IsString, Max, Min, MinLength } from 'class-validator';

export class CreateMovieDto {
  @IsString()
  @MinLength(2, { message: 'Judul minimal 2 karakter' })
  title: string;

  @IsString()
  type: string;

  @IsString()
  genre: string;

  @IsIn(['watching', 'completed', 'plan_to_watch'], { message: 'Status tidak valid' })
  status: string;

  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(10)
  rating?: number;
}