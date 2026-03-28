// d6d55423ac4c24d49e9f60344e707af2


import axios from "axios"

let API_Key="d6d55423ac4c24d49e9f60344e707af2";
let BASE_URL ="https://api.themoviedb.org/3"

// Popular movies
export const getPopularMovies=async (page=1)=>{
    try {

        const res =await axios.get(`${BASE_URL}/movie/popular?api_key=${API_Key}&language=en-US&page=${page}`);
        return res.data.results
        
    } catch (error) {
        console.log("error in fetching Movies" ,error);
    }
}

// single movie details
export const getSingleMovies=async (id)=>{
    try {

        const res =await axios.get(`${BASE_URL}/movie/${id}?api_key=${API_Key}&language=en-US`);
        return res.data
        
    } catch (error) {
        console.log("error in fetching Movie details" ,error);
    }
}



// trending movies
export const getTrendingMovies=async ()=>{
    try {
        
        const res=await axios.get(`${BASE_URL}/trending/movie/day?api_key=${API_Key}&language=en-US`);
        return res.data.results
        
    } catch (error) {
        console.log("error in fetching trending movies" ,error);
    }
}