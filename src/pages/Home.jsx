import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getPopularGames } from '../services/api';
import Slider from '../components/Slider';
import GameCard from '../components/GameCard';

const Home = () => {
    const [popularGames, setPopularGames] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchGames = async () => {
            try {
                const data = await getPopularGames();
                setPopularGames(data.results);
            } catch (error) {
                console.error('Failed to fetch games', error);
            } finally {
                setLoading(false);
            }
        };
        fetchGames();
    }, []);

    return (
        <div className="min-h-screen bg-gray-900 text-white pb-12">
            <div className="container mx-auto px-4 py-8">
                {loading ? (
                    <div className="flex justify-center items-center h-96">
                        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-purple-500"></div>
                    </div>
                ) : (
                    <>
                        <Slider games={popularGames.slice(0, 5)} />

                        <div className="mb-16 text-center max-w-2xl mx-auto">
                            <h2 className="text-3xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600">
                                Descubre tu próxima aventura
                            </h2>
                            <p className="text-gray-400 mb-8 text-lg">
                                Explora una enorme biblioteca de más de 500,000+ juegos. Busca tus favoritos, descubre joyas ocultas y sigue la pista de lo que quieres jugar a continuación.
                            </p>
                            <Link
                                to="/games"
                                className="bg-gray-800 hover:bg-gray-700 text-white font-semibold py-3 px-8 rounded-full border border-gray-700 transition-all hover:border-purple-500 hover:shadow-[0_0_15px_rgba(168,85,247,0.5)]"
                            >
                                Ver todos los juegos
                            </Link>
                        </div>

                        <div className="mb-8 flex items-end justify-between border-b border-gray-800 pb-4">
                            <h2 className="text-2xl font-bold">Tendencias</h2>
                            <Link to="/games" className="text-purple-400 hover:text-purple-300 text-sm font-medium">Ver todo →</Link>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                            {popularGames.map((game) => (
                                <GameCard key={game.id} game={game} />
                            ))}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default Home;
