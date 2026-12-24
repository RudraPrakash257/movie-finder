    import Navbar from './components/Navbar';
    import SearchBar from './components/SearchBar';
    import MovieList from './components/MovieList';
    import { Route,Routes } from 'react-router-dom';
    import Error from './components/Error';
    import {useState,useEffect} from 'react';
    import MovieDetails from './components/MovieDetails';

    const API_KEY = import.meta.env.VITE_OMDB_API_KEY;


    async function fetchMovies(searchTerm, signal) {
      const response = await fetch(`https://www.omdbapi.com/?s=${encodeURIComponent(searchTerm.trim())}&apikey=${API_KEY}`, { signal });
      const data = await response.json();
        if(!response.ok || data.Response === "False") {
          throw new Error(data.Error);
        }
      return data.Search;
    }




    function App() {

      const [searchTerm, setSearchTerm] = useState('');
      const [movies, setMovies] = useState([]);
      const [loading, setLoading] = useState(false);
      const  [error, setError] = useState(null);
    


      useEffect(()=>{
        if(searchTerm.trim() === '') return;

        const controller = new AbortController();

        async function loadMovies(){
          try {
            const moviesData = await fetchMovies(searchTerm, controller.signal);
            setMovies(moviesData);
          } catch (error) {
            if (error.name === "AbortError") {
              return;
            }

            setMovies([]);
            setError(error.message);
          } finally {
            if (!controller.signal.aborted) {
              setLoading(false);
            }
          }
        }

        // Wait until typing stops: the free API key allows 1,000 requests a day
        const timer = setTimeout(loadMovies, 400);

        return () => {
          clearTimeout(timer);
          controller.abort();
        };

      },[searchTerm]);


      function handleSearch(value) {
        setSearchTerm(value);
        setError(null);
        setLoading(value.trim() !== '');
        if (value.trim() === '') setMovies([]);
      }

      return (
        <div className="app">
        <Routes>
          <Route path="/movie-finder/movie/:imdbID" element={<MovieDetails />} />
          <Route path="/movie-finder/" element={
            <>
              <Navbar />
              <main className="page-content">
                <SearchBar searchTerm={searchTerm} setSearchTerm={handleSearch} />
                <div className="container">
                  <MovieList movies={movies} loading={loading} error={error} />
                </div>
              </main>
            </>
          } />
          <Route path="*" element={<Error message="This page does not exist." />} />
        </Routes>
        
        </div>
      );
    }




    export default App;
