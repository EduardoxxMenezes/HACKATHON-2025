import { Router } from "express";
import { PatientController } from "../controller/userController";

const router: Router = Router();
const controller = new PatientController();

router.post('/patients', controller.insert);
router.get('/patients/:id', controller.findById);
router.get('/patients', controller.findAll);
router.put('/patients/:id', controller.update);
router.delete('/patients/:id', controller.delete);

router.post('/zapi-webhook', controller.webhookZapi);
export default router;