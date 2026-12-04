import { Test, TestingModule } from '@nestjs/testing';
import { MesitaController } from './mesita.controller';

describe('MesitaController', () => {
  let controller: MesitaController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [MesitaController],
    }).compile();

    controller = module.get<MesitaController>(MesitaController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
