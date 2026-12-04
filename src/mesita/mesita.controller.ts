import { Controller,Get,Post,Delete,Put,Body,Param } from '@nestjs/common';
import {MesitaService} from "./mesita.service"
@Controller('mesita')
export class MesitaController {
    constructor(public mesaService:MesitaService){}

    @Post()
    crear(@Body() datos:any){
        let resultado= this.mesaService.crearService(datos);
        return resultado;
    }
    @Get()
    listar(){
        let respuesta=this.mesaService.listarService();
        return respuesta;
    }
    @Put(':id')
    actualizar(@Param('id') id:any,@Body() datos:any){
        let re=this.mesaService.actualizarService(id,datos);
        return re;
    }
    @Delete(':id')
    eliminar(@Param('id') id:any){
        let resp=this.mesaService.eliminarService(id);
        return resp;
    }

}