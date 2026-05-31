import axios from "axios";

const API = axios.create({
  baseURL: "https://recommendation-system-ltgw.onrender.com/api"
});

export const getMovies = async () => {
  const response = await API.get("/movies");
  return response.data;
};
export const getMovieById = async (id) => {
  const response = await API.get(`/movies/${id}`);
  return response.data;
};
export const likeMovie = async (movieId, token) => {
  const response = await API.post(
    `/movies/like/${movieId}`,
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};
export const unlikeMovie = async (
  movieId,
  token
) => {
  const response = await API.delete(
    `/movies/unlike/${movieId}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};
export const addReview = async (
  movieId,
  reviewData,
  token
) => {
  const response = await API.post(
    `/movies/review/${movieId}`,
    reviewData,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};
export const getRecommendations = async (token) => {
  const response = await API.get(
    "/movies/recommendations",
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};

export const searchMovies = async (title) => {
  const response = await API.get(
    `/movies/search?title=${title}`
  );

  return response.data;
};

export const getTrendingMovies = async () => {
  const response = await API.get("/movies/trending");
  return response.data;
};

export const addToWatchHistory = async (
  movieId,
  token
) => {
  const response = await API.post(
    `/movies/watch/${movieId}`,
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};