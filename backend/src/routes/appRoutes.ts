import type express from "express"
import authRoutes from "./authRoutes.ts"
import usersRoutes from "./usersRoutes.ts"
import moviesRoutes from "./moviesRoutes.ts"

export default (app: express.Application): void => {
    //globaalne error 500
    app.use(
        (req, res, next) => {next();}
    )
    //autoriseerimise routid asuvad siin
    app.use("/authentication", (req, res, next) => {next();}, authRoutes);

    //users routes
    app.use("/users", (req, res, next) => {next()}, usersRoutes)

    //movies routes
    app.use("/movies", (req, res, next) => {next()}, moviesRoutes)
    
}