import { RequestHandler, Router } from "express";
import { get_all_users, get_one_user } from "../controller/users.ctr";
import { checkAdminMiddleware } from "../middleware/checkAdmin.Middleware";
import { accessTokenMiddleware } from "../middleware/accessTokenMiddleware";
import { checkverifyMiddleware } from "../middleware/isVerify";

const usersRouter: Router = Router();

/**
 * @openapi
 * /users/get_all_users:
 *   get:
 *     summary: Получить список всех пользователей
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Список пользователей
 *       401:
 *         description: Не авторизован
 *       403:
 *         description: Нет прав администратора
 */
usersRouter.get(
  "/get_all_users",
  [accessTokenMiddleware, checkAdminMiddleware, checkverifyMiddleware],
  get_all_users as RequestHandler
);

/**
 * @openapi
 * /users/get_one_user/{id}:
 *   get:
 *     summary: Получить данные одного пользователя
 *     tags: [Users]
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
 *         description: Данные пользователя
 *       404:
 *         description: Пользователь не найден
 */
usersRouter.get(
  "/get_one_user/:id",
  [accessTokenMiddleware, checkAdminMiddleware, checkverifyMiddleware],
  get_one_user as RequestHandler
);

export default usersRouter;
