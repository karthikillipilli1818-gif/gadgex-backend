import { Test, TestingModule } from '@nestjs/testing';
import { AiInspectionController } from './ai-inspection.controller';

describe('AiInspectionController', () => {
  let controller: AiInspectionController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AiInspectionController],
    }).compile();

    controller = module.get<AiInspectionController>(AiInspectionController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
