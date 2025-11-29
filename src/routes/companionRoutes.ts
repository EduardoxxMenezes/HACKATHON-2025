import { Router } from "express";
import { CompanionController } from "../controller/companionController";

const router: Router = Router();
const controller = new CompanionController();

router.post('/companions', controller.insert);
router.get('/companions/patient/:patientId', controller.findAllByPatient);
router.get('/companions/:id', controller.findById);
router.put('/companions/:id', controller.update);
router.delete('/companions/:id', controller.delete);

export default router;