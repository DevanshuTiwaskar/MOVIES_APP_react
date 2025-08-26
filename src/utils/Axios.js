import axios from "axios";

const instance = axios.create({
  baseURL: "https://api.themoviedb.org/3",
  headers: {
    accept: "application/json",
    Authorization:
      "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJiOGRhYzY2MzcyNTI1MDY1MTk4YzZiNDA2YzFlOTlhMCIsIm5iZiI6MTc1NjEyNzA4MC4yNzMsInN1YiI6IjY4YWM1ZjY4ZTY0M2I3ZjgxMDlkYjJjMyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.lbiKkFudum4IeFhC57GzvB-xg3GoOvdwjvtrVR6g8Cc",
  },
});

export default instance;
