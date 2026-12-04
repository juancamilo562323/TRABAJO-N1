import { Injectable } from '@nestjs/common';
import {Repository} from 'typeorm'
import { InjectRepository } from '@nestjs/typeorm';
import {Mesita} from './mesita.entity'
@Injectable()
export class MesitaService {
    constructor(@InjectRepository(Mesita)
    public repoM:Repository<Mesita>){
    }
    crearService(datos:any){
        //insert into nom_tabla
        let {numero}=datos;
        let nuevo=this.repoM.save({numero:numero});
        return nuevo;
    }
    listarService(){
        let respuesta=this.repoM.find();
        return respuesta;
    }
    async actualizarService(id:any,datos:any){
        let {numero}=datos
        let actualizado=await this.repoM.update(id,{numero:numero})
        return {
            mensaje:"registro actualizado",
            actualizado
        }
    }
    eliminarService(id:any){
        let eliminado=this.repoM.delete(id)
        return{
            mensaje:"mesita eliminada correctamente",
            eliminado
        }
    }
}