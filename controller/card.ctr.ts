import { NextFunction, Request, Response } from "express";
import { Cart } from "../model/cards.model";
import { prodects } from "../model/products.model";
import { CartItem } from "../dto/types";
import { customError } from "../error/custom.error";

export const addToCart = async (req: Request, res: Response ,next:NextFunction) => {
  try {
    const user_id = req.user?.id;
    const product_id = parseInt(req.params.id);
    const { quantity } = req.body;

    if (!product_id) {
throw customError.badrequest(400,"product id is required")    }

    const existingItem = await Cart.findOne({ where: { user_id, product_id } });

    if (existingItem) {
      existingItem.quantity += quantity || 1;
      await existingItem.save();
    } else {

      const product =  await prodects.findOne({where:{id:product_id}})
      product?.update({ lost: product.lost- 1});

      await Cart.create({
        user_id,
        product_id,
        quantity: quantity || 1,
      });
    }

    res.status(200).json({ message: "Product added to cart" });
  } catch (error) {
    next(error)
  }
};

export const getUserCart = async (req: Request, res: Response,next:NextFunction) => {
  try {
    const user_id = req.user?.id;

    const cart: CartItem[] = await Cart.findAll({
      where: { user_id },
      raw: true,
    });

    if (!cart || cart.length === 0) {
throw customError.badrequest(400,"you dont have a cart")    }

    const productIds = cart.map(item => item.product_id);

    const products = await prodects.findAll({
      where: { id: productIds },
      raw: true,
    });

    let totalPrice = 0;
    cart.forEach(item => {
      const product = products.find(p => p.id === item.product_id);
      if (product) {
        totalPrice += Number(product.price) * item.quantity;
      }
    });

    res.status(200).json({
      cart,
      totalPrice,
    });
  } catch (error) {
    next(error)
  }
};

export const updateCartQuantity = async (req: Request, res: Response,next:NextFunction) => {
  try {
    const user_id = req.user?.id;
    const product_id = parseInt(req.params.id);
    const { quantity } = req.body;

    const item = await Cart.findOne({ where: { user_id, product_id } });
    if (!item) {
throw customError.badrequest(400,"product not found in cart")    }

    item.quantity = quantity;
    await item.save();

    res.status(200).json({ message: "Cart quantity updated" });
  } catch (error) {
    next(error)
  }
};

export const removeCart = async (req: Request, res: Response,next:NextFunction) => {
  try {
    const user_id = req.user?.id;
    const product_id = parseInt(req.params.id);

    await Cart.destroy({ where: { user_id, product_id } });


    const product = await prodects.findOne({ where: { id: product_id } });
    if (product) {
      await product.update({ lost: (product.lost) + 1 });
    }

    res.status(200).json({ message: "Product removed from cart" });
  } catch (error) {
    next(error)
  }
};
