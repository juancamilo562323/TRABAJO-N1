import { Module } from '@nestjs/common';
import { MesitaService } from './mesita.service';
import { MesitaController } from './mesita.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Mesita } from './mesita.entity';
@Module({
  providers: [MesitaService],
  controllers: [MesitaController],
  imports:[
    TypeOrmModule.forFeature([Mesita])
  ]

})
export class MesitaModule {}
