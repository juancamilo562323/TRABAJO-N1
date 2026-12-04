import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MesitaModule } from './mesita/mesita.module';
import { PlatoModule } from './plato/plato.module';
//conection bd
import { TypeOrmModule } from '@nestjs/typeorm';
//conecta env
import { ConfigModule,ConfigService } from '@nestjs/config';
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal:true
    }),
    //conexion
    TypeOrmModule.forRootAsync({
      inject:[ConfigService],
      useFactory:(config:ConfigService)=>({
        type:'mysql',
        host:config.get<string>('DB_HOST'),
        port:Number(config.get('DB_PORT')),
        username:config.get<string>('DB_USER'),
        password:config.get<string>('DB_PASSWORD'),
        database:config.get<string>('DB_DATABASE'),
        autoLoadEntities:true,
        ssl: { rejectUnauthorized: false },
      })
    }),
    MesitaModule,
     PlatoModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}