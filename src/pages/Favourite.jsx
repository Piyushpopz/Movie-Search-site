// import React from 'react'
// import "../css/Favourites.css"
// import {useMovieContext} from "../Context/MovieContext"
// import MovieCard from '../Components/MovieCard'

// const Favourite = () => {
//   const favourites = useMovieContext();
//  if (favourites) {
//     return <div className='movies-grid'>

//       {movies.map((movie) => (
//         <MovieCard movie={movie} key={movie.id}/>
//       ))}

//     </div>
//     }
    
//  }

//     return (
//       <div className='Favourites-empty'>
//       <h2>No Favourite Movies Yet</h2>
//       <p>Start adding movies to your favourites and they will appear here </p>
//     </div>
//   )
// }

// export default Favourite


// import React from "react";
// import "../css/Favourites.css";
// import { useMovieContext } from "../Context/MovieContext";
// import MovieCard from "../Components/MovieCard";

// const Favourite = () => {
//   const { favourites } = useMovieContext();

//   if (favourites) {
//     return (
//       <div className="favourites">
//         <h2>Your Favouties List...</h2>
//       <div className="movies-grid">
//         {favourites.map((movie) => (
//           <MovieCard movie={movie} key={movie.id} />
//         ))}
//       </div>
//       </div>
//     );
//   }

//   return (
//     <div className="Favourites-empty">
//       <h2>No Favourite Movies Yet</h2>
//       <p>
//         Start adding movies to your favourites and they will appear here
//       </p>
//     </div>
//   );
// };

// export default Favourite;

import React from "react";
import "../css/Favourites.css";
import { useMovieContext } from "../Context/MovieContext";
import MovieCard from "../Components/MovieCard";

const Favourite = () => {
  const { favourites } = useMovieContext();

  // If no favourite movies
  if (favourites.length === 0) {
    return (
      <div className="Favourites-empty">
        <h2>No Favourite Movies Yet</h2>

        <p>
          Start adding movies to your favourites and they will appear here
        </p>
      </div>
    );
  }

  // If favourites exist
  return (
    <div className="favourites">
      <h2>Your Favourites List...</h2>

      <div className="movies-grid">
        {favourites.map((movie) => (
          <MovieCard movie={movie} key={movie.id} />
        ))}
      </div>
    </div>
  );
};

export default Favourite;