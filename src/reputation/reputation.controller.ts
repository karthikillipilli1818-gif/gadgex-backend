import { Controller, Get, Param } from '@nestjs/common';
import { ReputationService } from './reputation.service';
import { UsersService } from '../users/users.service';

@Controller('reputation')
export class ReputationController {

  constructor(
    private reputationService: ReputationService,
    private usersService: UsersService,
  ) {}

  @Get(':userId')
  async getReputation(@Param('userId') userId: string) {

    const user = await this.usersService.getUser(Number(userId));

    if (!user) {
      return {
        message: "User not found"
      };
    }

    return this.reputationService.calculateTrustScore(user);

  }

}