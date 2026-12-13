import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Connecter from '../connecter/Connecter';
import AfficherMovies from '../movies/Movies';

function Navig() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Connecter />} />
        <Route path="/movies" element={<AfficherMovies />} />
      </Routes>
    </Router>
  );
}

export default Navig;