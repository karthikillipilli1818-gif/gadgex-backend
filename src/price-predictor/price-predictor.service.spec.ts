import { Test, TestingModule } from '@nestjs/testing';
import { PricePredictorService } from './price-predictor.service';

describe('PricePredictorService', () => {
  let service: PricePredictorService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PricePredictorService],
    }).compile();

    service = module.get<PricePredictorService>(PricePredictorService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
