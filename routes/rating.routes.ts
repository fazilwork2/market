import { Router } from "express";
import { accessTokenMiddleware } from "../middleware/accessTokenMiddleware";
import { addOrUpdateRating, getProductRatingSummary } from "../controller/rating.ctr";

const productRatingRouter = Router();

productRatingRouter.post("/rating", accessTokenMiddleware, addOrUpdateRating);
productRatingRouter.get("/ratingSum/:productId", getProductRatingSummary);

export default productRatingRouter;
