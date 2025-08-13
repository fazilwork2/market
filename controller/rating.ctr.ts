import { RequestHandler } from "express";
import { customError } from "../error/custom.error";
import { ProductRating } from "../model/ProductRating.model";
import { prodects } from "../model/products.model";


export const addOrUpdateRating: RequestHandler = async (req, res, next) => {
  try {
    const { productId, rating, review } = req.body;
    const userId = req.user?.id; 

    if (!productId || rating === undefined) {
      throw customError.badrequest(400,"productId и rating must be");
    }

    if (rating < 0 || rating > 5) {
      throw customError.badrequest(400,"rating 1 to 5");
    }

    const existing = await ProductRating.findOne({ where: { userId, productId } });

    if (existing) {
      existing.rating = rating;
      existing.review = review;
      await existing.save();
    } else {
      await ProductRating.create({ userId, productId, rating, review });
    }

    const ratings = await ProductRating.findAll({ where: { productId } });
    const avgRating = ratings.reduce((sum, r) => sum + r.rating, 0) / ratings.length;

    await prodects.update({ rating: avgRating }, { where: { id: productId } });

    res.json({ message: "rating is creating", averageRating: avgRating });
  } catch (err) {
    next(err);
  }
};

export const getProductRatingSummary: RequestHandler = async (req, res, next) => {
  try {
    const { productId } = req.params;
    const product = await prodects.findByPk(productId);

    if (!product) throw customError.badrequest(400,"product is not finded");

    res.json({
      productId: productId,
      averageRating: product.rating,
    });
  } catch (err) {
    next(err);
  }
};
