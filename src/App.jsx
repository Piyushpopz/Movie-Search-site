import React from 'react'
import './css/App.css';
import Favourites from './pages/Favourite';
import MovieCard from './Components/MovieCard';
import Home from './pages/Home';
import {Routes , Route } from "react-router-dom";
import NavBar from './Components/NavBar';
import { MovieProvider } from './Context/MovieContext';

const App = () => {
  return (
<MovieProvider>
  <NavBar/>
<main className='main-content'>
  <Routes>
    <Route path='/' element={<Home/>}/>
    <Route path='/favourites' element={<Favourites/>}/>
  </Routes>
</main>
</MovieProvider>
  );
}

export default App