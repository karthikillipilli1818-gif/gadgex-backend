import { Test, TestingModule } from '@nestjs/testing';
import { DeviceDetailsController } from './device-details.controller';

describe('DeviceDetailsController', () => {
  let controller: DeviceDetailsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [DeviceDetailsController],
    }).compile();

    controller = module.get<DeviceDetailsController>(DeviceDetailsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
