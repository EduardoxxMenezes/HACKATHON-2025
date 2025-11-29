import { Request, Response } from "express";
import { CompanionRepository } from "../repositories/companionRepositories";

const repo = new CompanionRepository();

export class CompanionController {

    async insert(req: Request, res: Response) {
        try {
            const { name, telephone, patientId } = req.body; 

            if (!patientId) {
                res.status(400).json({ message: "A patientId is required to create a companion." });
                return;
            }

            const companion = await repo.createCompanion(name, telephone, patientId);
            
            if (!companion) {
                 res.status(404).json({ message: "Patient not found. Cannot create companion." });
                 return;
            }

            res.status(201).json({ message: "Companion created successfully.", companion });
        } catch (error) {
            res.status(500).json({ message: "Error creating companion", details: error });
        }
    }

    async findAllByPatient(req: Request, res: Response) {
        try {
            const patientId = parseInt(req.params.patientId, 10);

            if (isNaN(patientId)) {
                res.status(400).json({ message: "Invalid patient ID." });
                return;
            }

            const companions = await repo.findCompanionsByPatient(patientId);
            res.json(companions);
        } catch (error) {
            res.status(500).json({ message: "Error fetching companions", details: error });
        }
    }

    async findById(req: Request, res: Response) {
        try {
            const id = parseInt(req.params.id, 10);
            const companion = await repo.findCompanionById(id);
            if (!companion) {
                res.status(404).json({ message: "Companion not found." });
                return;
            }

            res.json(companion);
        } catch (error) {
            res.status(500).json({ message: "Error fetching companion", details: error });
        }
    }

    async update(req: Request, res: Response) {
        try {
            const id = parseInt(req.params.id, 10);
            const updateFields = req.body; 

            const updated = await repo.updateCompanion(id, updateFields);

            if (!updated) {
                res.status(404).json({ message: "Companion not found." });
                return;
            }

            res.json({ message: "Companion updated successfully.", updated });
        } catch (error) {
            res.status(500).json({ message: "Error updating companion", details: error });
        }
    }

    async delete(req: Request, res: Response) {
        try {
            const id = parseInt(req.params.id, 10);
            const deleted = await repo.deleteCompanion(id);

            if (!deleted) {
                res.status(404).json({ message: "Companion not found." });
                return;
            }

            res.json({ message: "Companion deleted successfully." });
        } catch (error) {
            res.status(500).json({ message: "Error deleting companion", details: error });
        }
    }
}