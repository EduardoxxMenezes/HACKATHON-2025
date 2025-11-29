import AppDataSource from "../dataBase/dataSource";
import { User, color, genre } from "../model/user";

export class PatientRepository {
    private repository = AppDataSource.getRepository(User);

    async createPatient(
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
    ): Promise<User> {
        const newPatient = new User(
            userName, 
            bornDate, 
            telephone,
            createdAt,
            motherName,
            CPF,
            problem, 
            color, 
            biologicGenre,
            room
        );
        
        return await this.repository.save(newPatient);
    }

    async findPatientById(id: number): Promise<User | null> {
      
        return await this.repository.findOne({ 
            where: { id },
            relations: ["companions"] 
        });
    }

    async findPatientByTelephone(telephone: string): Promise<User | null> {
        return await this.repository.findOneBy({ telephone });
    }

    async updatePatient(id: number, fields: Partial<User>): Promise<User | null> {
        const existingPatient = await this.findPatientById(id);
        if (!existingPatient) return null;

        Object.assign(existingPatient, fields);
        return await this.repository.save(existingPatient);
    }

    async deletePatient(id: number): Promise<User | null> {
        const existingPatient = await this.findPatientById(id);
        if (!existingPatient) return null;
        return await this.repository.remove(existingPatient);
    }

    async findAllPatients(): Promise<User[]> {
     
        return await this.repository.find({
            relations: ["companions"]
        });
}}