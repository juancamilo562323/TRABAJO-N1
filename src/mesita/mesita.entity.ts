import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import {Plato} from "../plato/plato.entity"
@Entity('mesita')
export class Mesita{
    @PrimaryGeneratedColumn()
    id:number

    @Column()
    numero:number

    @OneToMany(()=>Mesita,mesita=>mesita.plato)
    plato:Plato
    //plato=new Plato()
}
//onetomany
//manytoone