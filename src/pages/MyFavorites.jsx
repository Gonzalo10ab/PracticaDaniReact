import React from 'react';
import { useSelector } from 'react-redux';
import GameCard from '../components/GameCard';
import { Link } from 'react-router-dom';

const MyFavorites = () => {
    const { favorites } = useSelector((state) => state.game);

    return (
        <div className="min-h-screen bg-gray-900 text-white py-12">
            <div className="container mx-auto px-4">
                <header className="mb-10 flex flex-col md:flex-row justify-between items-center gap-4">
                    <div>
                        <h1 className="text-4xl font-bold text-white mb-2">Mis Favoritos</h1>
                        <p className="text-gray-400">Tus juegos guardados para jugar después.</p>
                    </div>
                </header>

                {favorites.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {favorites.map((game) => (
                            <GameCard key={game.id} game={game} />
                        ))}
                    </div>
                ) : (
                    <div className="bg-gray-800 rounded-2xl p-12 text-center border border-gray-700">
                        <div className="w-20 h-20 bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-6 text-pink-500">
                            <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                            </svg>
                        </div>
                        <h2 className="text-2xl font-bold mb-4">Aún no tienes favoritos</h2>
                        <p className="text-gray-400 mb-8 max-w-md mx-auto">Explora nuestro catálogo y guarda los juegos que más te gusten con un solo clic.</p>
                        <Link to="/games" className="inline-block bg-purple-600 text-white px-8 py-3 rounded-full font-bold hover:bg-purple-700 transition-colors">
                            Explorar juegos
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
};

export default MyFavorites;
