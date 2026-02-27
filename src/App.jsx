import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Games from './pages/Games';
import GameDetails from './pages/GameDetails';
import PublisherSearch from './pages/PublisherSearch';
import PublisherDetails from './pages/PublisherDetails';
import Events from './pages/Events';
import MyFavorites from './pages/MyFavorites';
import MyEvents from './pages/MyEvents';
import ScrollToTop from './components/ScrollToTop';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen bg-gray-900">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/games" element={<Games />} />
            <Route path="/game/:id" element={<GameDetails />} />
            <Route path="/publishers" element={<PublisherSearch />} />
            <Route path="/publisher/:slug" element={<PublisherDetails />} />
            <Route path="/events" element={<Events />} />
            <Route path="/my-favorites" element={<MyFavorites />} />
            <Route path="/my-events" element={<MyEvents />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
