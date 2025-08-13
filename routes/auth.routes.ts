import { RequestHandler, Router } from "express";
import {
  changePassword,
  deleateAccount,
  forgatePassword,
  login,
  registration,
  UppdateAccount,
  verify
} from "../controller/auth.ctr";
import { accessTokenMiddleware } from "../middleware/accessTokenMiddleware";

const AuthRouter: Router = Router();

/**
 * @openapi
 * /auth/register:
 *   post:
 *     summary: Регистрация пользователя
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 example: user@example.com
 *               password:
 *                 type: string
 *                 example: 123456
 *     responses:
 *       200:
 *         description: Пользователь успешно зарегистрирован
 *       400:
 *         description: Ошибка валидации
 */
AuthRouter.post("/register", registration as RequestHandler);

/**
 * @openapi
 * /auth/login:
 *   post:
 *     summary: Вход в аккаунт
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 example: user@example.com
 *               password:
 *                 type: string
 *                 example: 123456
 *     responses:
 *       200:
 *         description: Успешный вход
 *       401:
 *         description: Неверные данные
 */
AuthRouter.post("/login", login as RequestHandler);

/**
 * @openapi
 * /auth/verify:
 *   post:
 *     summary: Подтверждение email
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - code
 *             properties:
 *               code:
 *                 type: string
 *                 example: 123456
 *     responses:
 *       200:
 *         description: Email подтверждён
 *       400:
 *         description: Неверный код
 */
AuthRouter.post("/verify", verify as RequestHandler);

/**
 * @openapi
 * /auth/deleateAcc:
 *   delete:
 *     summary: Удаление аккаунта
 *     tags: [Auth]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Аккаунт удалён
 *       401:
 *         description: Не авторизован
 */
AuthRouter.delete("/deleateAcc", accessTokenMiddleware, deleateAccount as RequestHandler);

/**
 * @openapi
 * /auth/uppdateAcc:
 *   patch:
 *     summary: Обновление данных аккаунта
 *     tags: [Auth]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: false
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *     responses:
 *       200:
 *         description: Аккаунт обновлён
 *       401:
 *         description: Не авторизован
 */
AuthRouter.patch("/uppdateAcc", accessTokenMiddleware, UppdateAccount as RequestHandler);

/**
 * @openapi
 * /auth/forgatePassword:
 *   get:
 *     summary: Запрос на сброс пароля
 *     tags: [Auth]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Инструкция отправлена
 *       401:
 *         description: Не авторизован
 */
AuthRouter.get("/forgatePassword", accessTokenMiddleware, forgatePassword as RequestHandler);

/**
 * @openapi
 * /auth/changePassword:
 *   patch:
 *     summary: Смена пароля
 *     tags: [Auth]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - oldPassword
 *               - newPassword
 *             properties:
 *               oldPassword:
 *                 type: string
 *               newPassword:
 *                 type: string
 *     responses:
 *       200:
 *         description: Пароль изменён
 *       401:
 *         description: Не авторизован
 */
AuthRouter.patch("/changePassword", accessTokenMiddleware, changePassword as RequestHandler);

export default AuthRouter;
