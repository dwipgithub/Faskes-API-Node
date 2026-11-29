import express from "express"
import { } from "dotenv/config"
import apiRouter from "./routes/index.js"
import docRouter from "./routes/docs.js"
import cookieParser from "cookie-parser"
import cors from "cors"
import { databaseFKTP, databaseFKRTL } from "./config/Database.js"

const app = express()

const checkDatabaseConnection = async (database, databaseName) => {

    try {

        await database.authenticate()

        console.log(`✅ ${databaseName} Connected`)

    } catch (error) {

        console.log(`❌ ${databaseName} Failed`)

        console.log(error.message)

    }
}

await checkDatabaseConnection(
    databaseFKTP,
    "Database FKTP"
)

await checkDatabaseConnection(
    databaseFKRTL,
    "Database FKRTL"
)

app.use(cors({
    credentials: true,
    origin: [process.env.ORIGIN]
}))

app.use(cookieParser())

app.use(express.json())

app.use(apiRouter)

app.use(docRouter)

app.listen(8000, () => {

    console.log("server running at port 8000")

})