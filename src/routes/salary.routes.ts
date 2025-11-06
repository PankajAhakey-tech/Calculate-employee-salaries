import { Router } from "express";
import { calculateSalary ,getSalary} from "../controllers/salary.controller";

const router = Router();

router.post('/cal-salray',calculateSalary)
router.get('/:employeeId',getSalary)

export default router;