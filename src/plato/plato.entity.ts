import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Mesita } from "../mesita/mesita.entity";
@Entity('plato')
export class Plato{
    @PrimaryGeneratedColumn()
    id:number

    @Column()
    nombre:string

    @Column()
    precio:number

    @ManyToOne(()=>Plato,plato=>plato.mesita)
    mesita:Mesita
}