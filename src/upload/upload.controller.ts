import { Controller, Post, UseInterceptors, UploadedFile, Body } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { UploadService } from './upload.service';

@Controller('upload')
export class UploadController {

  constructor(private readonly uploadService: UploadService) {}

  @Post('device-photo')
  @UseInterceptors(FileInterceptor('file'))
  async uploadDevicePhoto(
    @UploadedFile() file,
    @Body('listingId') listingId: number,
  ) {

    if (!file) {
      return { message: 'No file uploaded' };
    }

    const fileName = file.filename || file.originalname;

    await this.uploadService.savePhoto(listingId, fileName);

    return {
      message: 'File uploaded successfully',
      filename: fileName
    };
  }
}