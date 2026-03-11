import { Test, TestingModule } from '@nestjs/testing';
import { DevicePassportService } from './device-passport.service';

describe('DevicePassportService', () => {
  let service: DevicePassportService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [DevicePassportService],
    }).compile();

    service = module.get<DevicePassportService>(DevicePassportService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
