import Article from "../models/Article.js";

// Get all articles from MongoDB.
export async function getAllArticles() {
    return Article.find().sort({ id: 1 }).lean().exec();
}

// Get a single article by its numeric ID.
export async function getArticleById(id) {
    return Article.findOne({ id }).lean().exec();
}

// Count all articles in MongoDB.
export async function countArticles() {
    return Article.countDocuments().exec();
}
