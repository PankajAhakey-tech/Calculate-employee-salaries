import { Router } from "express";
const router = Router();

import { distributedPayroll, payrollHistory } from "../controllers/payroll.controller";

router.post('/',distributedPayroll)
router.get('/history',payrollHistory)

export default router