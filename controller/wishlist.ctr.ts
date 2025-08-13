import { NextFunction, Request, Response } from "express";
import { Wishlist } from "../model/wishlist.model";
import { customError } from "../error/custom.error";

export const addToWishlist = async (req: Request, res: Response,next:NextFunction) => {
  try {
    const user_id = req.user?.id;
    const { product_id } = req.body;

    if (!user_id) throw customError.badrequest(400,"product id is required");

    const whishChek = await Wishlist.findOne({ where: { user_id, product_id } });
    if (whishChek) {
      throw customError.badrequest(400,"product id is required");
    }

    await Wishlist.create({ user_id, product_id });
    res.status(200).json({message:"added"})
  } catch (error) {
    next(error)
  }
};

export const getWishlist = async (req: Request, res: Response,next:NextFunction) => {
  try {
    const user_id = req.user?.id;
    if (!user_id) throw customError.badrequest(400,"product id is required");

    const items = await Wishlist.findAll({ where: { user_id } });
    res.status(200).json(items);
  } catch (error) {
    next(error)
  }
};

export const removeFromWishlist = async (req: Request, res: Response,next:NextFunction) => {
  try {
    const user_id = req.user?.id;
    const { product_id } = req.params;
    
    await Wishlist.destroy({ where: { user_id, product_id } });
    res.status(200).json({ message: "deleted from wishlist" });
  } catch (error) {
    next(error)
  }
};
