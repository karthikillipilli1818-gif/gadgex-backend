import { Test, TestingModule } from '@nestjs/testing';
import { PricePredictorController } from './price-predictor.controller';

describe('PricePredictorController', () => {
  let controller: PricePredictorController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PricePredictorController],
    }).compile();

    controller = module.get<PricePredictorController>(PricePredictorController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
