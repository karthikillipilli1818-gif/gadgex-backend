import { Injectable } from '@nestjs/common';

@Injectable()
export class BrandsService {

  getBrands() {
    return [
      { id: 1, name: 'Apple' },
      { id: 2, name: 'Samsung' },
      { id: 3, name: 'OnePlus' },
      { id: 4, name: 'Xiaomi' },
      { id: 5, name: 'Google' }
    ];
  }

}