// import React from 'react'
// import {createContext , useState , useContext , useEffect } from "react";

// const MovieContext =  createContext()

// export const useMovieContext = () => useContext(MovieContext)

// export const MovieProvider = ({children}) => {
//   const[favourites , setfavourites] = useState([])

//   useEffect(()=>{
//     const storedFavs = localStorage.getItem("favourites")

//     if (storedFavs) setfavourites(JSON.parse(storedFavs))
//   },[])

//   useEffect(()=>{
//     localStorage.setItem('favourites' , JSON.stringify(favourites))
//   },[favourites])

// const addtoFavourites = (movie) => {
//   setfavourites(prev => [...prev , movie])
// }

// const removefromFavourites = (movieId) => {
//   setfavourites(prev => prev.filter(movie => movie.id !== movieId))
// }

// const isFavourite = (movieId) => {
//   return favourites.some(movie => movie.id === movieId)
// }

// const value = {
//   favourites, 
//   addtoFavourites,
//   removefromFavourites,
//   isFavourite
// }

// return <MovieContext.Provider value={value}>
//   {children}
// </MovieContext.Provider>




// import React, { createContext, useState, useContext, useEffect } from "react";

// const MovieContext = createContext();

// export const useMovieContext = () => useContext(MovieContext);

// export const MovieProvider = ({ children }) => {
//   const [favourites, setFavourites] = useState([]);

//   useEffect(() => {
//     const storedFavs = localStorage.getItem("favourites");

//     if (storedFavs) {
//       setFavourites(JSON.parse(storedFavs));
//     }
//   }, []);

//   useEffect(() => {
//     localStorage.setItem("favourites", JSON.stringify(favourites));
//   }, [favourites]);

//   const addToFavourites = (movie) => {
//     setFavourites((prev) => [...prev, movie]);
//   };

//   const removeFromFavourites = (movieId) => {
//     setFavourites((prev) =>
//       prev.filter((movie) => movie.id !== movieId)
//     );
//   };

//   const isFavourite = (movieId) => {
//     return favourites.some((movie) => movie.id === movieId);
//   };

//   const value = {
//     favourites,
//     addToFavourites,
//     removeFromFavourites,
//     isFavourite,
//   };

//   return (
//     <MovieContext.Provider value={value}>
//       {children}
//     </MovieContext.Provider>
//   );
// };



// import React, { createContext, useState, useEffect } from "react";

// const MovieContext = createContext();
// export default MovieContext;

// export const useMovieContext = () => useContext(MovieContext);

// export const MovieProvider = ({ children }) => {
//   const [favourites, setFavourites] = useState(() => {
//     const storedFavs = localStorage.getItem("favourites");
//     return storedFavs ? JSON.parse(storedFavs) : [];
//   });

//   useEffect(() => {
//     localStorage.setItem("favourites", JSON.stringify(favourites));
//   }, [favourites]);

//   const addToFavourites = (movie) => {
//     setFavourites((prev) => [...prev, movie]);
//   };

//   const removeFromFavourites = (movieId) => {
//     setFavourites((prev) =>
//       prev.filter((movie) => movie.id !== movieId)
//     );
//   };

//   const isFavourite = (movieId) => {
//     return favourites.some((movie) => movie.id === movieId);
//   };

//   return (
//     <MovieContext.Provider
//       value={{
//         favourites,
//         addToFavourites,
//         removeFromFavourites,
//         isFavourite,
//       }}
//     >
//       {children}
//     </MovieContext.Provider>
//   );
// };


//  useable code is below....


import React, {
  createContext,
  useState,
  useEffect,
  useContext,
} from "react";

const MovieContext = createContext();

export const useMovieContext = () => {
  return useContext(MovieContext);
};

export const MovieProvider = ({ children }) => {
  const [favourites, setFavourites] = useState(() => {
    const storedFavs = localStorage.getItem("favourites");
    return storedFavs ? JSON.parse(storedFavs) : [];
  });

  useEffect(() => {
    localStorage.setItem("favourites", JSON.stringify(favourites));
  }, [favourites]);

  const addToFavourites = (movie) => {
    setFavourites((prev) => [...prev, movie]);
  };

  const removeFromFavourites = (movieId) => {
    setFavourites((prev) =>
      prev.filter((movie) => movie.id !== movieId)
    );
  };

  const isFavourite = (movieId) => {
    return favourites.some((movie) => movie.id === movieId);
  };

  return (
    <MovieContext.Provider
      value={{
        favourites,
        addToFavourites,
        removeFromFavourites,
        isFavourite,
      }}
    >
      {children}
    </MovieContext.Provider>
  );
};