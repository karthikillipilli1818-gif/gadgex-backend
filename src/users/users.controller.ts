import { Controller, Post, Body, Get, Param } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {

  constructor(private usersService: UsersService) {}

  @Post()
  createUser(@Body() body: any) {
    return this.usersService.createUser(body);
  }

  @Get()
  getUsers() {
    return this.usersService.getUsers();
  }

  @Post('kyc')
  submitKyc(@Body() body: any) {
    return this.usersService.submitKyc(body);
  }

  @Get(':id/reputation')
  getReputation(@Param('id') id: number) {
    return this.usersService.getUserReputation(Number(id));
  }

}