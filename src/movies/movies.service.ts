import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMovieDto } from './dto/create-movie.dto';
import { UpdateMovieDto } from './dto/update-movie.dto';

@Injectable()
export class MoviesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createMovieDto: CreateMovieDto) {
    const exists = await this.prisma.movie.findUnique({
      where: { title: createMovieDto.title },
    });
    if (exists) {
      throw new ConflictException(
        `Judul "${createMovieDto.title}" sudah ada di WatchTrove`,
      );
    }

    return this.prisma.movie.create({
      data: {
        title: createMovieDto.title,
        type: createMovieDto.type,
        genre: createMovieDto.genre,
        status: createMovieDto.status,
        rating: createMovieDto.rating ?? 0,
      },
    });
  }

  findAll() {
    return this.prisma.movie.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string) {
    const movie = await this.prisma.movie.findUnique({
      where: { id },
    });
    if (!movie) {
      throw new NotFoundException(`Film dengan ID ${id} tidak ditemukan`);
    }
    return movie;
  }

  async update(id: string, updateMovieDto: UpdateMovieDto) {
    try {
      return await this.prisma.movie.update({
        where: { id },
        data: updateMovieDto,
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new NotFoundException(`Film dengan ID ${id} tidak ditemukan`);
      }
      throw error;
    }
  }

  async remove(id: string) {
    try {
      await this.prisma.movie.delete({
        where: { id },
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new NotFoundException(`Film dengan ID ${id} tidak ditemukan`);
      }
      throw error;
    }
  }
}