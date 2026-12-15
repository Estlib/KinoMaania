export interface MovieSummary {
    id: string,
    MovieName: string,
    MovieDescription: string,
    ReleaseDate: string,
    MovieGenresID: string | null
}
export interface Movie extends MovieSummary{
    ImageURL: string | null,
    IsLikedBy: string | null,
    MovieReviewsIDs: JSON | null,
    MovieCommentsIDs: JSON | null,
}