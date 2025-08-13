import { NextFunction, Request, Response } from "express";
import { prodects } from "../model/products.model";
import { Op } from "sequelize";
import { pages } from "../dto/types";
import { customError } from "../error/custom.error";

export const createProducts = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const id = req.user?.id;
    const { title, price, desc, category, rating, seled, inStock, lost, size } =
      req.body;

    const checkproduct = await prodects.findAll({ where: { title } });

    if (!checkproduct) {
throw customError.badrequest(400,"product id is required")    }

    await prodects.create({
      title,
      price,
      desc,
      category,
      rating,
      seled,
      inStock,
      lost,
      size,
      createdBy: id,
    });

    res.status(200).json({
      message: "products is succsse created",
    });
  } catch (error: any) {
    next(error)
  }
};

export const get_all_products = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
      
    let page = parseInt(req.query.page as string) || 1;
    let limit = parseInt(req.query.limit as string) || 1;

    

    const products = await prodects.findAll();

    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;

    const result: pages<(typeof products)[0]> = {
      totalPage: Math.ceil(products.length / limit),
      result: products.slice(startIndex, endIndex),
    };

    if (page * limit < products.length) {
      result.next = {
        page: page + 1,
        limit: limit,
      };
    }

    if (page > 1) {
      result.prev = {
        page: page - 1,
        limit: limit,
      };
    }

    res.status(200).json(result);
  } catch (error: any) {
    next(error)
  }
}

export const get_one_products = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;

    const prodect = await prodects.findByPk(id);

    res.status(200).json({
      prodect,
      message: "good finded",
    });
  } catch (error: any) {
    next(error)
  }
};

export const updateProduct = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;

    const { title, price, desc, category, rating, seled, inStock, lost, size } =
      req.body;

    await prodects.update(
      { title, price, desc, category, rating, seled, inStock, lost, size },
      { where: { id } }
    );

    res.status(200).json({
      message: "good update",
    });
  } catch (error: any) {
    next(error)
  }
};

export const deleatProduct = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;

    await prodects.destroy({ where: { id } });

    res.status(200).json({
      message: "all good deleated",
    });
  } catch (error: any) {
    next(error)
  }
};

export const searchProducts = async (req: Request, res: Response,next:NextFunction) => {
  try {
    const { search } = req.query;

    const whereClause = search ? { title: { [Op.iLike]: `%${search}%` } } : {};

    const products = await prodects.findAll({ where: whereClause });

    res.status(200).json(products);
  } catch (error) {
    next(error)
  }
};

export const searchByCategory = async (req: Request, res: Response,next:NextFunction) => {
  try {
    const { category } = req.query;

    if (!category) {
      return res.status(400).json({ message: "categori is not finded" });
    }

    const products = await prodects.findAll({
      where: {
        category: category.toString().toLowerCase(), 
      },
    });

    res.status(200).json(products);
  } catch (error) {
    next(error)
  }
};

export const promotion = async (req:Request, res: Response,next:NextFunction) => {
  try {
    

    let page = parseInt(req.query.page as string) || 1;
    let limit = parseInt(req.query.limit as string) || 1;

    

    const products = await prodects.findAll({
      where: { akise: { [Op.gt]: 1 } },
    });

    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;

    const result: pages<(typeof products)[0]> = {
      totalPage: Math.ceil(products.length / limit),
      result: products.slice(startIndex, endIndex),
    };

    if (page * limit < products.length) {
      result.next = {
        page: page + 1,
        limit: limit,
      };
    }

    if (page > 1) {
      result.prev = {
        page: page - 1,
        limit: limit,
      };
    }

    res.status(200).json(result);
  } catch (error) {
    next(error)
  }
};

export const getTop5Products = async (req: Request, res: Response,next:NextFunction) => {
  try {
    const topProducts = await prodects.findAll({
      order: [["seled", "DESC"]],
      limit: 5,
    });

    res.status(200).json(topProducts);
  } catch (error) {
    next(error)
}
}