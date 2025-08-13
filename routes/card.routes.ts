import { RequestHandler, Router } from "express";
import {
  addToCart,
  getUserCart,
  removeCart,
  updateCartQuantity,
} from "../controller/card.ctr";
import { accessTokenMiddleware } from "../middleware/accessTokenMiddleware";
import { checkAwthorMiddleware } from "../middleware/canDealet";

const cardsRouter: Router = Router();

/**
 * @openapi
 * /cart/addCards/{id}:
 *   post:
 *     summary: Добавить товар в корзину
 *     tags: [Cart]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID товара
 *     responses:
 *       200:
 *         description: Товар добавлен в корзину
 *       401:
 *         description: Не авторизован
 *       404:
 *         description: Товар не найден
 */
cardsRouter.post(
  "/addCards/:id",
  accessTokenMiddleware,
  addToCart as RequestHandler
);

/**
 * @openapi
 * /cart/mycards:
 *   get:
 *     summary: Получить корзину текущего пользователя
 *     tags: [Cart]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Список товаров в корзине
 *       401:
 *         description: Не авторизован
 */
cardsRouter.get(
  "/mycards",
  accessTokenMiddleware,
  getUserCart as RequestHandler
);

/**
 * @openapi
 * /cart/deleteCards/{id}:
 *   delete:
 *     summary: Удалить товар из корзины
 *     tags: [Cart]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID товара в корзине
 *     responses:
 *       200:
 *         description: Товар удалён из корзины
 *       401:
 *         description: Не авторизован
 *       403:
 *         description: Нет прав на удаление
 *       404:
 *         description: Товар не найден
 */
cardsRouter.delete(
  "/deleteCards/:id",
  [accessTokenMiddleware, checkAwthorMiddleware],
  removeCart as RequestHandler
);

/**
 * @openapi
 * /cart/updateCards/{id}:
 *   patch:
 *     summary: Обновить количество товара в корзине
 *     tags: [Cart]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID товара в корзине
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - quantity
 *             properties:
 *               quantity:
 *                 type: integer
 *                 example: 3
 *     responses:
 *       200:
 *         description: Количество товара обновлено
 *       401:
 *         description: Не авторизован
 *       403:
 *         description: Нет прав
 *       404:
 *         description: Товар не найден
 */
cardsRouter.patch(
  "/updateCards/:id",
  [accessTokenMiddleware, checkAwthorMiddleware],
  updateCartQuantity as RequestHandler
);

export default cardsRouter;
