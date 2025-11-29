import { Request, Response } from "express";
import { PatientRepository } from "../repositories/userRepository";
import { sendZapiText } from "../services/zapService";

const repo = new PatientRepository();

export class PatientController {

    async insert(req: Request, res: Response) {
        try {
            const { userName, bornDate, telephone, motherName, cpf } = req.body;

            if (!userName || !bornDate || !telephone || !motherName || !cpf) {
                res.status(400).json({ message: "Preencha todos os campos obrigatórios." });
                return;
            }

            const existing = await repo.findPatientByTelephone(telephone);
            if (existing) {
                res.status(400).json({ message: "Paciente com este telefone já existe." });
                return;
            }

            const patient = await repo.createPatient(
                userName, 
                new Date(bornDate),
                telephone,
                new Date(), 
                motherName,
                cpf
            );

            const cleanPhone = telephone.replace(/\D/g, ''); 
            const fullNumber = `55${cleanPhone}`; 
            
            const message = `Olá ${userName}, seu cadastro foi realizado com sucesso.`;

            await sendZapiText(fullNumber, message);

            res.status(201).json({ message: "Paciente cadastrado com sucesso.", patient });
        } catch (error) {
            res.status(500).json({ message: "Erro ao criar paciente", details: error });
        }
    }

    async webhookZapi(req: Request, res: Response) {
        try {
            if (req.body.type === 'ReceivedCallback' && req.body.text) {
                const messageText = req.body.text.message;
                const fromPhone = req.body.phone;

                const patient = await repo.findPatientByTelephone(fromPhone);

                if (!patient) {
                    await sendZapiText(fromPhone, "Olá! Não encontramos cadastro para este número.");
                    res.status(200).send();
                    return;
                }

                const dadosFormatados = `
 Dados do Paciente - Hospital Centenário 

Nome: ${patient.userName}
Nascimento: ${patient.bornDate}
Mãe: ${patient.motherName}
CPF: ${patient.CPF}
Telefone: ${patient.telephone}
Queixa Principal: ${patient.problem || "Não informada"}
Classificação: ${patient.color || "Aguardando Triagem"}
Local/Sala: ${patient.room || "Recepção"}
Data Entrada: ${patient.createdAt}

Caso note algum erro, dirija-se à recepção.`;

                await sendZapiText(fromPhone, dadosFormatados);
            }

            res.status(200).send();

        } catch (error) {
            console.error("Erro no webhook Z-API:", error);
            res.status(500).send();
        }
    }

    async findAll(req: Request, res: Response) {
        const patients = await repo.findAllPatients();
        res.json(patients);
    }

    async findById(req: Request, res: Response) {
        const id = parseInt(req.params.id, 10);
        const patient = await repo.findPatientById(id);
        if (!patient) return res.status(404).json({ message: "Não encontrado" });
        res.json(patient);
    }

    async update(req: Request, res: Response) {
        const id = parseInt(req.params.id, 10);
        const updated = await repo.updatePatient(id, req.body);
        if (!updated) return res.status(404).json({ message: "Não encontrado" });
        res.json({ message: "Atualizado", updated });
    }

    async delete(req: Request, res: Response) {
        const id = parseInt(req.params.id, 10);
        const deleted = await repo.deletePatient(id);
        if (!deleted) return res.status(404).json({ message: "Não encontrado" });
        res.json({ message: "Deletado" });
    }
}

