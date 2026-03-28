import express from "express";
import { submitForm } from "../controllers/formController.js";
import { upload } from "../middleware/upload.js";

const router = express.Router();

router.post("/submit", upload.array("documents"), submitForm);

export default router;


