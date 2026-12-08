import * as express from "express"
import {db} from "../db.ts"
import Utilities from "./Utilities.ts"
import {v7 as uuidv7} from "uuid"
import { Movie } from "../models/Movie.ts"

const MoviesController = {
    async create(req: express.Request, res: express.Response) {
        //must be admin
        if(!res.locals.userId) {
            return res.status(403).send({error: "Access Denied"})
        }
        const handler = await db.users.findByPk(res.locals.userId)
        if (handler?.UserStatus !== "admin") {
            return res.status(403).send({error: "Access Denied, missing credentials"})            
        }

        //check content
        const requiredFields = ["MovieName", "MovieDescription", "ReleaseDate", "MovieGenresID"]
        const missingFields = requiredFields.filter(field => !req.body[field])
        
        if (missingFields.length > 0) {
            return res.status(400).send({
                error:"Missing parameters, please review data",
                missing: missingFields
            })
        }

        const newMovie = {
            id: uuidv7(),
            MovieName: req.body.MovieName,
            MovieDescription: req.body.MovieDescription,
            ReleaseDate: req.body.ReleaseDate,
            MovieGenresID: req.body.MovieGenresID,
            ImageURL: req.body.ImageURL,
            IsLikedBy: 0,
            createdAt: new Date(),
            updatedAt: new Date(),
        }

        const createdMovie = await db.movies.create(newMovie)

        return res
        .location(`${Utilities.getBaseURL(req)}/movies/${createdMovie.id}`)
        .send({"OK":"OK"})
        .status(201);

    },
    async getall(req: express.Request, res: express.Response) {
        const movies = await db.movies.findAll();
        return res.status(200).send(
            movies.map(
                ({id, MovieName, IsLikedBy, ImageURL}) => 
                    {return{id, MovieName, IsLikedBy, ImageURL}}
            )
        )
    },
    async getById(req: express.Request, res: express.Response) {
        const movie = await MoviesController.getMovie(req, res)
        if (!movie) {
            return
        }
        return res.status(200).send(movie)
    },
    async modifyById(req: express.Request, res:express.Response) {
        //must be admin
        if(!res.locals.userId) {
            return res.status(403).send({error: "Access Denied"})
        }
        const handler = await db.users.findByPk(res.locals.userId)
        if (handler?.UserStatus !== "admin") {
            return res.status(403).send({error: "Access Denied, missing credentials"})            
        }

        const requiredFields = ["MovieName","MovieDescription","ReleaseDate","MovieGenresID"]
        const missingFields = requiredFields.filter(field => !req.body[field])

        if(missingFields.length > 0) {
            return res.status(400)
            .send({
                    error:"Missing parameters, please review data",
                    missing: missingFields
                })
        }

        const movieToBeModified = await MoviesController.getMovie(req, res)
        if (!movieToBeModified) {
            return res.status(404).send({error: `Movie with this ID is not found. ${req.params.id}`})
        }

        const modifiedMovie = {
            MovieName: req.body.MovieName || movieToBeModified.MovieName,
            MovieDescription: req.body.MovieDescription || movieToBeModified.MovieDescription,
            ReleaseDate: req.body.ReleaseDate || movieToBeModified.ReleaseDate,
            MovieGenresID: req.body.MovieGenresID || movieToBeModified.MovieGenresID,
            IsLikedBy: req.body.IsLikedBy || movieToBeModified.IsLikedBy,
            ImageURL: req.body.ImageURL || movieToBeModified.ImageURL,
            MovieReviewsIDs: req.body.MovieReviewsIDs || movieToBeModified.MovieReviewsIDs,
            MovieCommentsIDs: req.body.MovieCommentsIDs || movieToBeModified.MovieCommentsIDs,
            updatedAt: new Date()
        }

        await db.movies.update(modifiedMovie, 
            {where: 
                {id:req.params.id}
            })

        return res.location(`${Utilities.getBaseURL(req)}/movies/${movieToBeModified}`)
        .status(201)
        .send(modifiedMovie)

    },
    async deleteById(req: express.Request, res: express.Response) {
        //must be admin
        if(!res.locals.userId) {
            return res.status(403).send({error: "Access Denied"})
        }
        const handler = await db.users.findByPk(res.locals.userId)
        if (handler?.UserStatus !== "admin") {
            return res.status(403).send({error: "Access Denied, missing credentials"})            
        }
        if (!req.params.id) {
            return res.status(400).send({error:"No id provided."})
        }

        const movieToBeDeleted = await MoviesController.getMovie(req, res)
        if (!movieToBeDeleted) {
            return;
        }
        await movieToBeDeleted.destroy();
        return res.status(204).send({error:"No content"})
    },
    async getMovie(req: express.Request, res: express.Response) {
        let movieID: string = req.params.id as string
        const movie = await db.movies.findByPk(movieID)
        if (!movie) {
            res.status(404).send({error:`Movie with this ID is not found. ${movieID}`})
            return null
        }
        return movie
    }
}

export default MoviesController