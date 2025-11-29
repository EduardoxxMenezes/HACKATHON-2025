import {
    Entity, 
    PrimaryGeneratedColumn, 
    Column, 
    ManyToOne, 
    JoinColumn
} from 'typeorm';

import { User } from './user'; 

@Entity('Companion')
export class Companion {
    
    @PrimaryGeneratedColumn()
    id!: number;
    
    @Column({ type: "varchar", length: 255, nullable: false })
    name: string;

    @Column({ type: 'varchar', length: 25, nullable: false})
    telephone: string;

    @ManyToOne(() => User, user => user.companions, { 
        nullable: false, 
        onDelete: 'CASCADE'
    })
    @JoinColumn({ name: 'patientId' })
    patient: User;
    
    constructor(name: string, telephone: string, patient: User) {
        this.name = name;
        this.telephone = telephone;
        this.patient = patient;
    }
}