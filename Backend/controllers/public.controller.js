const Inquiry = require("../models/inquiry.model");
const PortfolioItem = require("../models/portfolioItem.model");
const Feedback = require("../models/feedback.model");

const listPortfolio = async (req, res) => {
  const { tags, search, page = 1, limit = 12 } = req.query;
  const query = { status: "published" };
  if (tags) query.tags = { $in: tags.split(",") };
  if (search) query.title = { $regex: search, $options: "i" };

  const items = await PortfolioItem.find(query)
    .sort({ createdAt: -1 })
    .skip((page - 1) * limit)
    .limit(Number(limit));
  res.json({ items });
};

const getPortfolioItem = async (req, res) => {
  const item = await PortfolioItem.findOne({ slug: req.params.slug, status: "published" });
  if (!item) return res.status(404).json({ message: "Not found" });
  res.json({ item });
};

const createInquiry = async (req, res) => {
  const inquiry = await Inquiry.create(req.body);
  // TODO: add email + notification hooks
  res.status(201).json({ inquiry });
};

const listTestimonials = async (_req, res) => {
  const testimonials = await Feedback.find({ isPublicTestimonial: true }).sort({ createdAt: -1 }).limit(20);
  res.json({ testimonials });
};

module.exports = { listPortfolio, getPortfolioItem, createInquiry, listTestimonials };



