import { Controller, Get, Param } from '@nestjs/common';
import { SeriesService } from './series.service';

@Controller('brands')
export class SeriesController {

  constructor(private readonly seriesService: SeriesService) {}

  @Get(':id/series')
  getSeries(@Param('id') id: string) {
    return this.seriesService.getSeriesByBrand(Number(id));
  }

}