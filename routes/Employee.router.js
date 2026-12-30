
import express from "express";
import EmployeeController from "../controller/Faculty.controller.js";
import auth from "../middleware/auth.js";

const router = express.Router();

router.post("/add", EmployeeController.add);
router.post("/Login", EmployeeController.login);

router.get("/all", auth, EmployeeController.getAll);
router.get("/authLogin", auth, EmployeeController.authLogin);

router.get("/logout", auth, EmployeeController.logout);
router.get("/logoutAll", auth, EmployeeController.logoutall);

router.delete("/delete", auth, EmployeeController.Delete);
router.patch("/update", auth, EmployeeController.update);

export default router;
