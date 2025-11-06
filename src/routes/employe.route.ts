import express from "express";
import { createEmployee ,getEmployee,getAllEmploye} from "../controllers/employee.controller";
import { markAttendance } from "../controllers/attendance.controller";
const router = express()

import { verifyToken } from "../middleware/auth";
import { autorizeRoles } from "../middleware/roles";

router.post('/create',createEmployee)


router.get('/all',verifyToken,autorizeRoles("admin","hr"),getAllEmploye)
router.get('/:id',verifyToken,autorizeRoles("admin","hr"),getEmployee)
// router.get('/:id',getEmployee)
router.post('/mark',verifyToken,autorizeRoles("admin","hr"),markAttendance)
export default router