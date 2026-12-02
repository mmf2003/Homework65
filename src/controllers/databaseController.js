import { getAllArticles, getArticleById } from "../services/articleService.js";

// GET /database/articles
export async function getDatabaseArticles(req, res) {
    try {
        const articles = await getAllArticles();

        return res.status(200).json({
            success: true,
            source: "MongoDB Atlas",
            count: articles.length,
            articles,
        });
    } catch (error) {
        console.error("Failed to fetch articles:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch articles from database.",
        });
    }
}

// GET /database/articles/:id
export async function getDatabaseArticleById(req, res) {
    try {
        const rawId = req.params.id;
        const id = Number(rawId);

        // Validate article ID.
        if (!/^\d+$/.test(rawId) || !Number.isSafeInteger(id) || id <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid article ID.",
            });
        }

        const article = await getArticleById(id);

        // Handle missing article.
        if (!article) {
            return res.status(404).json({
                success: false,
                message: "Article not found.",
            });
        }

        return res.status(200).json({
            success: true,
            source: "MongoDB Atlas",
            article,
        });
    } catch (error) {
        console.error("Failed to fetch article:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch article from database.",
        });
    }
}
