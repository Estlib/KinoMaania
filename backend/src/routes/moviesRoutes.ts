import express from "express";
import checkRequestBody from "../controllers/middleware/checkRequestBody.ts";
import MoviesController from "../controllers/MoviesController.ts";
import jwtAuth from "../controllers/middleware/jwtAuth.ts"

const router = express.Router();

router.post("/", (req, res, next) => {next()}, jwtAuth, checkRequestBody, MoviesController.create)
router.get("/", (req, res, next) => {next()}, MoviesController.getall)
router.get("/:id",(req, res, next) => {next()}, MoviesController.getById)
router.put("/:id", (req, res, next) => {next()}, jwtAuth, checkRequestBody, MoviesController.modifyById)
router.delete("/:id", (req, res, next) => {next()}, jwtAuth, MoviesController.deleteById)

export default router