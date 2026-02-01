import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getAllGames, searchGames } from '../services/api';
import GameCard from '../components/GameCard';

const Games = () => {
    const [games, setGames] = useState([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true); // Simplified assumption, ideally API returns total count
    const [searchParams] = useSearchParams();
    const query = searchParams.get('search');

    useEffect(() => {
        // Reset page when search query changes
        setPage(1);
    }, [query]);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            window.scrollTo({ top: 0, behavior: 'smooth' }); // Scroll to top when fetching

            try {
                const data = query ? await searchGames(query) : await getAllGames(page);
                setGames(data.results);
                setHasMore(data.next !== null);
            } catch (error) {
                console.error('Error fetching games:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [query, page]);

    const handlePrevious = () => {
        if (page > 1) setPage(page - 1);
    };

    const handleNext = () => {
        if (hasMore) setPage(page + 1);
    };

    return (
        <div className="min-h-screen bg-gray-900 text-white py-8">
            <div className="container mx-auto px-4">
                <h1 className="text-3xl font-bold mb-8 border-l-4 border-purple-500 pl-4">
                    {query ? `Resultados para "${query}"` : 'Todos los juegos'}
                </h1>

                {loading ? (
                    <div className="flex justify-center items-center h-64">
                        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
                    </div>
                ) : (
                    <>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                            {games.length > 0 ? (
                                games.map((game) => (
                                    <GameCard key={game.id} game={game} />
                                ))
                            ) : (
                                <div className="col-span-full text-center py-12 text-gray-500">
                                    No se encontraron juegos. Intenta una búsqueda diferente.
                                </div>
                            )}
                        </div>

                        {!query && games.length > 0 && (
                            <div className="flex justify-center mt-12 gap-4">
                                <button
                                    onClick={handlePrevious}
                                    disabled={page === 1}
                                    className={`px-6 py-2 rounded-full font-semibold transition-all ${page === 1
                                        ? 'bg-gray-800 text-gray-600 cursor-not-allowed'
                                        : 'bg-purple-600 hover:bg-purple-700 text-white shadow-lg hover:shadow-purple-500/30'
                                        }`}
                                >
                                    Anterior
                                </button>
                                <span className="flex items-center text-gray-400 font-medium">
                                    Página {page}
                                </span>
                                <button
                                    onClick={handleNext}
                                    disabled={!hasMore}
                                    className={`px-6 py-2 rounded-full font-semibold transition-all ${!hasMore
                                        ? 'bg-gray-800 text-gray-600 cursor-not-allowed'
                                        : 'bg-purple-600 hover:bg-purple-700 text-white shadow-lg hover:shadow-purple-500/30'
                                        }`}
                                >
                                    Siguiente
                                </button>
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
};

export default Games;
