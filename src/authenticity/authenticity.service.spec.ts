import { Test, TestingModule } from '@nestjs/testing';
import { AuthenticityService } from './authenticity.service';

describe('AuthenticityService', () => {
  let service: AuthenticityService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AuthenticityService],
    }).compile();

    service = module.get<AuthenticityService>(AuthenticityService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
