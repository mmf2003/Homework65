import { Router } from "express";

import {
    getDatabaseArticles,
    getDatabaseArticleById,
} from "../controllers/databaseController.js";

const router = Router();

// Get all articles from MongoDB.
router.get("/articles", getDatabaseArticles);

// Get a single article from MongoDB.
router.get("/articles/:id", getDatabaseArticleById);

export default router;
