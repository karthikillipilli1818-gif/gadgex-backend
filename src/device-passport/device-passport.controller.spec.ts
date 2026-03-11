import { Test, TestingModule } from '@nestjs/testing';
import { DevicePassportController } from './device-passport.controller';

describe('DevicePassportController', () => {
  let controller: DevicePassportController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [DevicePassportController],
    }).compile();

    controller = module.get<DevicePassportController>(DevicePassportController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
