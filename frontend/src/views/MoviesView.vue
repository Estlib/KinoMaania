<script setup lang="ts">

    import {ref} from "vue"
    //import {Movie, MovieSummary} from "@/types/Movie"
    import { moviesServices } from "@/services/moviesServices"
    import MoviesList from "@/components/movie/MoviesList.vue"

    const selectedMovieId = ref<string | null>(null)
    const editing = ref(false)
    const listVersion = ref(0)
    const detailsVersion = ref(0)
    const error = ref("")

    // function selectMovie(id: string) {
    //     selectedMovieId.value = id
    //     editing.value = false
    // }
    // function addMovie() {
    //     selectedMovieId.value = null
    //     editing.value = true
    // }

</script>

<template>
    <main>
        <h1>Moveess</h1>
        <!-- add button here to add movie, displkay only to admin -->
         <p>
            <MoviesList 
            :key="listVersion" 
            
            />

         </p>
    </main>
</template>