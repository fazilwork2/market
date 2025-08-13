import { RequestHandler, Router } from "express";
import {
  createProducts,
  deleatProduct,
  get_all_products,
  get_one_products,
  getTop5Products,
  promotion,
  searchByCategory,
  searchProducts,
  updateProduct,
} from "../controller/products.ctr";
import { accessTokenMiddleware } from "../middleware/accessTokenMiddleware";
import { checkAwthorMiddleware } from "../middleware/canDealet";
import { checkAdminMiddleware } from "../middleware/checkAdmin.Middleware";
import { checkverifyMiddleware } from "../middleware/isVerify";

const productRouter: Router = Router();

/**
 * @openapi
 * /products/addProduct:
 *   post:
 *     summary: Добавить новый товар
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - price
 *               - stock
 *             properties:
 *               name:
 *                 type: string
 *               price:
 *                 type: number
 *               stock:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Товар успешно создан
 *       401:
 *         description: Не авторизован
 *       403:
 *         description: Нет прав администратора
 */
productRouter.post(
  "/addProduct",
  [checkverifyMiddleware, accessTokenMiddleware, checkAdminMiddleware],
  createProducts as RequestHandler
);

/**
 * @openapi
 * /products/getOneProduct/{id}:
 *   get:
 *     summary: Получить информацию о товаре
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Информация о товаре
 *       404:
 *         description: Товар не найден
 */
productRouter.get(
  "/getOneProduct/:id",
  [checkverifyMiddleware, accessTokenMiddleware],
  get_one_products as RequestHandler
);

/**
 * @openapi
 * /products/getAllProduct:
 *   get:
 *     summary: Получить список всех товаров
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Список товаров
 *       403:
 *         description: Нет прав администратора
 */
productRouter.get(
  "/getAllProduct",
  [checkverifyMiddleware, accessTokenMiddleware, checkAdminMiddleware],
  get_all_products as RequestHandler
);

/**
 * @openapi
 * /products/updetaProduct/{id}:
 *   patch:
 *     summary: Обновить данные о товаре
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               price:
 *                 type: number
 *               stock:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Товар обновлён
 *       404:
 *         description: Товар не найден
 */
productRouter.patch(
  "/updetaProduct/:id",
  [checkverifyMiddleware, accessTokenMiddleware, checkAwthorMiddleware],
  updateProduct as RequestHandler
);

/**
 * @openapi
 * /products/deleat/{id}:
 *   delete:
 *     summary: Удалить товар
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Товар удалён
 *       404:
 *         description: Товар не найден
 */
productRouter.delete(
  "/deleat/:id",
  [checkverifyMiddleware, accessTokenMiddleware, checkAwthorMiddleware],
  deleatProduct as RequestHandler
);

/**
 * @openapi
 * /products/searching:
 *   get:
 *     summary: Поиск товаров по названию
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: q
 *         in: query
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Список найденных товаров
 */
productRouter.get(
  "/searching",
  [checkverifyMiddleware, accessTokenMiddleware],
  searchProducts as RequestHandler
);

/**
 * @openapi
 * /products/categori:
 *   get:
 *     summary: Поиск товаров по категории
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: category
 *         in: query
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Список товаров в категории
 */
productRouter.get(
  "/categori",
  [checkverifyMiddleware, accessTokenMiddleware],
  searchByCategory as RequestHandler
);

/**
 * @openapi
 * /products/promotion:
 *   get:
 *     summary: Получить товары со скидкой
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Список товаров со скидкой
 */
productRouter.get(
  "/promotion",
  [checkverifyMiddleware, accessTokenMiddleware],
  promotion as RequestHandler
);

/**
 * @openapi
 * /products/top5:
 *   get:
 *     summary: Получить топ-5 товаров
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Топ-5 товаров
 */
productRouter.get(
  "/top5",
  [checkverifyMiddleware, accessTokenMiddleware],
  getTop5Products as RequestHandler
);

export default productRouter;
