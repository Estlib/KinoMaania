import express from "express";
import checkRequestBody from "../controllers/middleware/checkRequestBody.ts";
import MoviesController from "../controllers/MoviesController.ts";
import jwtAuth from "../controllers/middleware/jwtAuth.ts"

const router = express.Router();

router.post("/", (req, res, next) => {next()}, jwtAuth, checkRequestBody, MoviesController.create)
router.get("/", (req, res, next) => {next()}, checkRequestBody, MoviesController.getall)
router.get("/:id",(req, res, next) => {next()}, checkRequestBody, MoviesController.getById)
//modifybyid
//deletebyid

export default router