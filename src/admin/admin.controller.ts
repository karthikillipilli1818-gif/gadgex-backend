import { Controller, Get, Post, Param } from '@nestjs/common';
import { AdminService } from './admin.service';

@Controller('admin')
export class AdminController {

  constructor(private readonly adminService: AdminService) {}

  @Get('pending')
  getPendingListings() {
    return this.adminService.getPendingListings();
  }

  @Post('approve/:id')
  approveListing(@Param('id') id: number) {
    return this.adminService.approveListing(id);
  }

  @Post('reject/:id')
  rejectListing(@Param('id') id: number) {
    return this.adminService.rejectListing(id);
  }

}