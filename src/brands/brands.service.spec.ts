import { Injectable } from '@nestjs/common';

@Injectable()
export class BrandsService {

  getBrands() {
    return [
      { id: 1, name: 'Apple' },
      { id: 2, name: 'Samsung' },
      { id: 3, name: 'OnePlus' },
      { id: 4, name: 'Xiaomi' },
      { id: 5, name: 'Google' },
      { id: 6, name: 'Oppo' },
      { id: 7, name: 'Vivo' },
      { id: 8, name: 'Realme' }
    ];
  }

}