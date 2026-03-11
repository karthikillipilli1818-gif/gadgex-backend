import { Test, TestingModule } from '@nestjs/testing';
import { DeviceDetailsService } from './device-details.service';

describe('DeviceDetailsService', () => {
  let service: DeviceDetailsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [DeviceDetailsService],
    }).compile();

    service = module.get<DeviceDetailsService>(DeviceDetailsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
