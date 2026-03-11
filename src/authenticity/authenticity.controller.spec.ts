import { Test, TestingModule } from '@nestjs/testing';
import { AuthenticityController } from './authenticity.controller';

describe('AuthenticityController', () => {
  let controller: AuthenticityController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthenticityController],
    }).compile();

    controller = module.get<AuthenticityController>(AuthenticityController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
