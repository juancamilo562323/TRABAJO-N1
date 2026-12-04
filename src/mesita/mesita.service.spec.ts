import { Test, TestingModule } from '@nestjs/testing';
import { MesitaService } from './mesita.service';

describe('MesitaService', () => {
  let service: MesitaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [MesitaService],
    }).compile();

    service = module.get<MesitaService>(MesitaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
