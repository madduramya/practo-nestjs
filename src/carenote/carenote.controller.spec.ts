import { Test, TestingModule } from '@nestjs/testing';
import { CarenoteController } from './carenote.controller';

describe('CarenoteController', () => {
  let controller: CarenoteController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CarenoteController],
    }).compile();

    controller = module.get<CarenoteController>(CarenoteController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
