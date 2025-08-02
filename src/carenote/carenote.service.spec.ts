import { Test, TestingModule } from '@nestjs/testing';
import { CarenoteService } from './carenotes.service';

describe('CarenoteService', () => {
  let service: CarenoteService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CarenoteService],
    }).compile();

    service = module.get<CarenoteService>(CarenoteService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
