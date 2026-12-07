import type { UUID } from "node:crypto";
import {DataTypes, Model, UUIDV4} from "sequelize";
import type {InferAttributes, InferCreationAttributes,CreationOptional,Sequelize} from "sequelize";
import type {Json} from "sequelize/lib/utils"

export class Movie extends Model<InferAttributes<Movie>,InferCreationAttributes<Movie>> {
    //musthave
    declare MovieName: string;
    declare MovieDescription: string;
    declare ReleaseDate: Date;
    declare MovieGenresID: string;

    //canhave
    declare id: CreationOptional<string>;
    declare ImageURL: CreationOptional<string | null>;
    declare IsLikedBy: CreationOptional<number>;
    declare MovieReviewsIDs: CreationOptional<Json | null>;
    declare MovieCommentsIDs: CreationOptional<Json | null>;

    //dbhas
    declare createdAt: CreationOptional<Date>;
    declare updatedAt: CreationOptional<Date>;
}

export default function initMovieModel(sequelize: Sequelize) {
    Movie.init(
        {
            id: {
                type: DataTypes.UUID,
                defaultValue: UUIDV4,
                primaryKey: true
            },
            MovieName: {
                type: DataTypes.STRING,
                allowNull: false,
            },
            MovieDescription: {
                type: DataTypes.TEXT,
                allowNull: false
            },
            ReleaseDate: {
                type: DataTypes.DATE,
                allowNull: false
            },
            ImageURL: {type: DataTypes.STRING},
            IsLikedBy: {type: DataTypes.INTEGER, defaultValue: 0},
            MovieReviewsIDs: {type: DataTypes.JSON},
            MovieCommentsIDs: {type: DataTypes.JSON},
            MovieGenresID: {type: DataTypes.UUID},
            createdAt: DataTypes.DATE,
            updatedAt: DataTypes.DATE,
        },
        {
            sequelize,
            modelName: "Movie"
        }
    )
    return Movie;
}