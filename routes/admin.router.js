import express from "express";
import auth from "../middleware/auth.js";
import EmployeeController from "../controller/Faculty.controller.js";

const router = express.Router();

router.delete("/deleteEmployee/:id", auth, EmployeeController.Delete);

router.patch("/UpdateEmployee/:id", auth, EmployeeController.update);

export default router;
