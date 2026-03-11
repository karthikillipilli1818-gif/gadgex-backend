import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UploadController } from './upload.controller';
import { UploadService } from './upload.service';
import { ListingPhoto } from '../listings/listing-photo.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ListingPhoto])],
  controllers: [UploadController],
  providers: [UploadService],
})
export class UploadModule {}