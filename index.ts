import express from "express";
import cors from "cors";
import dotenv from"dotenv"
import usersRouter from "./routes/users.routes";
import AuthRouter from "./routes/auth.routes";
import cookieParser from "cookie-parser";
import cardsRouter from "./routes/card.routes";
import productRouter from "./routes/products.routes";
import wishlistRouter from "./routes/wishlist.routes";
import { erormidleware } from "./middleware/error.middleware";
import productRatingRouter from "./routes/rating.routes";


const app = express()

app.use(cors())
app.use(express.json())
dotenv.config()
app.use(cookieParser())

const PORT = process.env.PORT||3000


// router

app.use(usersRouter)
app.use(cardsRouter)
app.use(productRouter)
app.use(AuthRouter)
app.use(wishlistRouter)
app.use(productRatingRouter)

app.use(erormidleware)

app.listen(PORT,()=> console.log(`PORT work in ${PORT} `))