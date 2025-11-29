import AppDataSource from "../dataBase/dataSource";
import { Companion } from "../model/companion";
import { User } from "../model/user";

export class CompanionRepository {
    private repository = AppDataSource.getRepository(Companion);
    private patientRepository = AppDataSource.getRepository(User);

    async createCompanion(
        name: string, 
        telephone: string, 
        patientId: number
    ): Promise<Companion | null> {
        
        const patient = await this.patientRepository.findOneBy({ id: patientId });

        if (!patient) {
            console.error(`Paciente com ID ${patientId} não encontrado.`);
            return null;
        }

        const newCompanion = new Companion(name, telephone, patient);
        
        return await this.repository.save(newCompanion);
    }

    async findCompanionById(id: number): Promise<Companion | null> {
        return await this.repository.findOne({ where: { id }, relations: ['patient'] });
    }

    async findCompanionsByPatient(patientId: number): Promise<Companion[]> {
        return await this.repository.find({
            where: {
                patient: { id: patientId }
            }
        });
    }

    async updateCompanion(id: number, fields: Partial<Companion>): Promise<Companion | null> {
        const existingCompanion = await this.findCompanionById(id);
        if (!existingCompanion) return null;

        Object.assign(existingCompanion, fields);
        return await this.repository.save(existingCompanion);
    }

    async deleteCompanion(id: number): Promise<Companion | null> {
        const existingCompanion = await this.findCompanionById(id);
        if (!existingCompanion) return null;
        return await this.repository.remove(existingCompanion);
    }

    async findAllCompanions(): Promise<Companion[]> {
        return await this.repository.find();
    }
}