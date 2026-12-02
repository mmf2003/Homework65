import { getAllArticles, getArticleById } from "../services/articleService.js";

// Validate numeric article ID.
function isValidArticleId(rawId) {
    const id = Number(rawId);

    return /^\d+$/.test(rawId) && Number.isSafeInteger(id) && id > 0;
}

// Render database error page.
function renderDatabaseError(res, status, message) {
    return res.status(status).render("ejs/databaseError.ejs", {
        status,
        message,
    });
}

// GET /database/articles
export async function renderDatabaseArticles(req, res) {
    try {
        const articles = await getAllArticles();

        return res.render("ejs/database.ejs", {
            articles,
            totalArticles: articles.length,
        });
    } catch (error) {
        console.error("Failed to fetch articles:", error.message);

        return renderDatabaseError(
            res,
            500,
            "Failed to fetch articles from database.",
        );
    }
}

// GET /database/articles/:id
export async function renderDatabaseArticleById(req, res) {
    try {
        const rawId = req.params.id;

        if (!isValidArticleId(rawId)) {
            return renderDatabaseError(res, 400, "Invalid article ID.");
        }

        const article = await getArticleById(Number(rawId));

        if (!article) {
            return renderDatabaseError(res, 404, "Article not found.");
        }

        return res.render("ejs/databaseArticle.ejs", {
            article,
        });
    } catch (error) {
        console.error("Failed to fetch article:", error.message);

        return renderDatabaseError(
            res,
            500,
            "Failed to fetch article from database.",
        );
    }
}

// GET /database/api/articles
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

// GET /database/api/articles/:id
export async function getDatabaseArticleById(req, res) {
    try {
        const rawId = req.params.id;

        if (!isValidArticleId(rawId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid article ID.",
            });
        }

        const article = await getArticleById(Number(rawId));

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
