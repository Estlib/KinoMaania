<script setup lang="ts">

    import {ref, onMounted} from "vue"
    import { moviesServices } from "@/services/moviesServices";
    import type { MovieSummary } from "@/types/Movie";

    const movies = ref<MovieSummary[]>([])
    const isLoading = ref(false)
    const error = ref("")
    const emit = defineEmits<{
        select: [id:string]
        }>()

    async function loadMovies() {
        isLoading.value = true
        error.value = ""

        try {
            movies.value = await moviesServices.getAll()
        } catch (err) {
            error.value = "Cannot load movies, cinema closed :C"
            console.log(err)
        } finally {
            isLoading.value = false
        }
    }
onMounted(loadMovies)

</script>

<template>
    <section>
        <h2>Movies</h2>
        <button @click="loadMovies">Reload list</button>
        <p v-if="isLoading">Please wait, getting popcorn...</p>
        <p v-else-if="error">{{ error }}</p>
        <p v-else-if="movies.length === 0">No movies found at all :c</p>
        <ul v-else>
            <li v-for="movie in movies" :key="movie.id">
                {{ movie.MovieName }}
                {{ movie.MovieDescription }}
                {{ movie.MovieGenresID }}
                {{ movie.ReleaseDate }}
            </li>
        </ul>
    </section>
</template>