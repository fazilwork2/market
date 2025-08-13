import { RequestHandler, Router } from "express";
import { addToWishlist, getWishlist, removeFromWishlist } from "../controller/wishlist.ctr";
import { accessTokenMiddleware } from "../middleware/accessTokenMiddleware";

const wishlistRouter = Router();

/**
 * @openapi
 * /wishlist/addwish:
 *   post:
 *     summary: Добавить товар в избранное
 *     tags: [Wishlist]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - product_id
 *             properties:
 *               product_id:
 *                 type: integer
 *                 example: 5
 *     responses:
 *       200:
 *         description: Товар добавлен в избранное
 *       401:
 *         description: Не авторизован
 */
wishlistRouter.post("/addwish", accessTokenMiddleware, addToWishlist as RequestHandler);

/**
 * @openapi
 * /wishlist/getwish:
 *   get:
 *     summary: Получить список избранных товаров
 *     tags: [Wishlist]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Список избранных товаров
 *       401:
 *         description: Не авторизован
 */
wishlistRouter.get("/getwish", accessTokenMiddleware, getWishlist as RequestHandler);

/**
 * @openapi
 * /wishlist/deleatWish/{product_id}:
 *   delete:
 *     summary: Удалить товар из избранного
 *     tags: [Wishlist]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: product_id
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *         example: 5
 *     responses:
 *       200:
 *         description: Товар удален из избранного
 *       401:
 *         description: Не авторизован
 *       404:
 *         description: Товар не найден в избранном
 */
wishlistRouter.delete("/deleatWish/:product_id", accessTokenMiddleware, removeFromWishlist as RequestHandler);

export default wishlistRouter;
