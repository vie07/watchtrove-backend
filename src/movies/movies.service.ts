import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateMovieDto } from './dto/create-movie.dto';
import { UpdateMovieDto } from './dto/update-movie.dto';
import { Movie } from './entities/movie.entity';

@Injectable()
export class MoviesService {
  private movies: Movie[] = [
    {
      id: '1',
      title: 'Interstellar',
      type: 'Film Layar Lebar',
      genre: 'Sci-Fi, Adventure',
      status: 'completed',
      rating: 9.5,
      createdAt: new Date().toISOString(),
    },
  ];

  create(createMovieDto: CreateMovieDto): Movie {
    const exists = this.movies.find(
      (m) => m.title.toLowerCase() === createMovieDto.title.toLowerCase(),
    );
    if (exists) {
      throw new ConflictException(`Judul "${createMovieDto.title}" sudah ada di WatchTrove`);
    }

    const newMovie: Movie = {
      id: Date.now().toString(),
      title: createMovieDto.title,
      type: createMovieDto.type,
      genre: createMovieDto.genre,
      status: createMovieDto.status,
      rating: createMovieDto.rating ?? 0,
      createdAt: new Date().toISOString(),
    };
    this.movies.push(newMovie);
    return newMovie;
  }

  findAll(): Movie[] {
    return this.movies;
  }

  findOne(id: string): Movie {
    const movie = this.movies.find((m) => m.id === id);
    if (!movie) {
      throw new NotFoundException(`Film dengan ID ${id} tidak ditemukan`);
    }
    return movie;
  }

  update(id: string, updateMovieDto: UpdateMovieDto): Movie {
    const movie = this.findOne(id);
    Object.assign(movie, updateMovieDto);
    return movie;
  }

  remove(id: string): void {
    const index = this.movies.findIndex((m) => m.id === id);
    if (index === -1) {
      throw new NotFoundException(`Film dengan ID ${id} tidak ditemukan`);
    }
    this.movies.splice(index, 1);
  }
}