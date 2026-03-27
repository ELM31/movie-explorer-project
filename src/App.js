import { useState, useEffect } from "react"
import MovieGrid from "./components/MovieGrid"
import "./styles.css"
import Header from "./components/Header";
import Controls from "./components/Controls";
import Pagination from "./components/Pagination";

const API_KEY = "539a9bea67a9f760afcd5057d1c2dd8b"

function App() {

  const [movies, setMovies] = useState([])
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [currentSort, setCurrentSort] = useState("")
  const [searchQuery, setSearchQuery] = useState("")


  const fetchMovies = async () => {
    let url = "";
    if (searchQuery === "") {
      url = `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&page=${currentPage}&sort_by=${currentSort}`;
    } else {
      url = `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${searchQuery}&page=${currentPage}`;
    }

    const res = await fetch(url);
    const data = await res.json();

    let movieResults = data.results || [];

    // MANUAL SORT (For Search results where the API fails us)
    if (searchQuery !== "" && currentSort !== "") {
      movieResults = [...movieResults].sort((a, b) => {
        if (currentSort === "release_date.desc") return new Date(b.release_date) - new Date(a.release_date);
        if (currentSort === "release_date.asc") return new Date(a.release_date) - new Date(b.release_date);
        if (currentSort === "vote_average.desc") return b.vote_average - a.vote_average;
        if (currentSort === "vote_average.asc") return a.vote_average - b.vote_average;
        return 0;
      });
    }

    setMovies(movieResults);
    setTotalPages(data.total_pages);
  };

  useEffect(() => {
    fetchMovies();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPage, currentSort, searchQuery]);


  return (
    <div>
      <Header />
      
      {/* This component uses the .controls class from your CSS */}
      <Controls 
        setSearchQuery={setSearchQuery} 
        setCurrentPage={setCurrentPage} 
        setCurrentSort={setCurrentSort} 
      />

      <MovieGrid movies={movies} />

      {/* This component uses the .pagination class from your CSS */}
      <Pagination 
        currentPage={currentPage} 
        totalPages={totalPages} 
        setCurrentPage={setCurrentPage} 
      />
    </div>
  )
}

export default App