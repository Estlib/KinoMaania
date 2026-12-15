import { apiFetch } from "@/api/client"
import type {Movie, MovieSummary} from "@/types/Movie"
const API_URL = import.meta.env.VITE_BACKEND_URL

export const moviesServices = {
    //read all movies by summary
    getAll(): Promise<MovieSummary[]> {
        return apiFetch<MovieSummary[]>("/movies")
    },
    // //getbyid
    // getThisMovie(id: string): Promise<Movie> {
    //     return apiFetch<Movie>(`/movies/${id}`)
    // },
    // addNewMovie(movie: Movie): 

}