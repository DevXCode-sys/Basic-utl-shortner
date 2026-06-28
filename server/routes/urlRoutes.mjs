import express from "express";
import {
    createUrl,
    redirectUrl,
} from "../controllers/urlController.mjs";

const router = express.Router();

router.post("/shorten", createUrl);
router.get("/:shortId", redirectUrl);

export default router;