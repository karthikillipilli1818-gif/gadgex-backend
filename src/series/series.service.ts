import { Injectable } from '@nestjs/common';

@Injectable()
export class SeriesService {

  getSeriesByBrand(brandId: number) {

    if (brandId === 1) {
      return [
        { id: 1, name: 'iPhone Series' }
      ];
    }

    if (brandId === 2) {
      return [
        { id: 2, name: 'Galaxy S' },
        { id: 3, name: 'Galaxy Z' },
        { id: 4, name: 'Galaxy A' }
      ];
    }

    return [];
  }

}