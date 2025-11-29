import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    OneToMany
} from 'typeorm';
import { Companion } from './companion';

export enum color {
    BLUE = 'blue',
    GREEN = 'green',
    YELLOW = 'yellow',
    ORANGE = 'orange',
    RED = 'red'
}

export enum genre {
    MALE = 'male',
    FEMALE = 'female',
}

@Entity('User')
export class User {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ type: "varchar", length: 255, nullable: false })
    userName: string;

    @Column({ type: "varchar", length: 255, nullable: false })
    motherName: string;

    @Column({ type: 'varchar', length: 14, nullable: false })
    CPF: string;

    @Column({ type: 'date', nullable: false })
    bornDate: Date;

    @Column({ type: 'varchar', length: 25, nullable: false })
    telephone: string;

    @Column({ type: "varchar", length: 255, nullable: true })
    problem?: string;

    @Column({ type: "enum", enum: color, nullable: true })
    color?: color;

    @Column({ type: 'date', nullable: false })
    createdAt: Date;

    @Column({ type: 'enum', enum: genre, nullable: true })
    biologicGenre?: genre;

    @Column({ type: "varchar", length: 100, nullable: true })
    room?: string;
    

    @OneToMany(() => Companion, (companion) => companion.patient)
    companions!: Companion[];

    constructor(
        userName: string,
        bornDate: Date,
        telephone: string,
        createdAt: Date,
        motherName: string,
        CPF: string,
        problem?: string,
        color?: color,
        biologicGenre?: genre,
        room?: string
    ) {
        this.userName = userName;
        this.bornDate = bornDate;
        this.telephone = telephone;
        this.motherName = motherName;
        this.CPF = CPF;
        this.problem = problem;
        this.color = color;
        this.createdAt = createdAt;
        this.biologicGenre = biologicGenre;
        this.room = room;
    }


}