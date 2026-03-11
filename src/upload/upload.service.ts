import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ListingPhoto } from '../listings/listing-photo.entity';

@Injectable()
export class UploadService {

  constructor(
    @InjectRepository(ListingPhoto)
    private photoRepo: Repository<ListingPhoto>,
  ) {}

  async savePhoto(listingId: number, fileName: string) {

    const photo = this.photoRepo.create({
      listingId: listingId,
      imageUrl: fileName,
    });

    return this.photoRepo.save(photo);
  }
}