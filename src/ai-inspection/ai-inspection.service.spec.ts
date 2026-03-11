import { Test, TestingModule } from '@nestjs/testing';
import { AiInspectionService } from './ai-inspection.service';

describe('AiInspectionService', () => {
  let service: AiInspectionService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AiInspectionService],
    }).compile();

    service = module.get<AiInspectionService>(AiInspectionService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
