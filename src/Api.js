// src/api.js
 

// Create an axios instance with default settings
import axios from "axios";

export const tmdb = axios.create({
  baseURL: "https://api.themoviedb.org/3",
  params: {
    api_key: "9b8ec1fabb74e6d02f0f32d8d2c258b8", // Replace with your real TMDB API key
    language: "fr-FR",
   
  },
});
