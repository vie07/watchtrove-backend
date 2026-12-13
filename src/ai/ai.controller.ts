import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { AiService } from './ai.service';
import { ParseMovieDto } from './dto/parse-movie.dto';

@UseGuards(JwtAuthGuard)
@Controller('ai')
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('parse-movie')
  async parseMovie(@Body() dto: ParseMovieDto) {
    return this.aiService.parseMovieText(dto.text);
  }
}