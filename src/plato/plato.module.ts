import { Module } from '@nestjs/common';
import { PlatoService } from './plato.service';
import { PlatoController } from './plato.controller';

@Module({
  providers: [PlatoService],
  controllers: [PlatoController]
})
export class PlatoModule {}
