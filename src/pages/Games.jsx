import React, { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { searchGames, fetchAllGames, resetSearchResults } from '../redux/slices/gameSlice';
import GameCard from '../components/GameCard';

const Games = () => {
    const dispatch = useDispatch();
    const { searchResults, allGames, loading, loadingGames, hasMore, error } = useSelector((state) => state.game);
    const [searchParams, setSearchParams] = useSearchParams();

    const query = searchParams.get('search');
    const page = parseInt(searchParams.get('page') || '1');
    const genres = searchParams.get('genres');
    const tags = searchParams.get('tags');
    const publishers = searchParams.get('publishers');

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });

        if (query) {
            dispatch(searchGames(query));
        } else {
            // Clean search results when not searching
            dispatch(resetSearchResults());
            dispatch(fetchAllGames({
                page,
                genres,
                tags,
                publishers
            }));
        }
    }, [query, page, genres, tags, publishers, dispatch]);

    const displayGames = query ? searchResults : allGames;
    const isLoading = query ? loading : loadingGames;

    const handlePageChange = (newPage) => {
        const newParams = new URLSearchParams(searchParams);
        newParams.set('page', newPage);
        setSearchParams(newParams);
    };

    const handlePrevious = () => {
        if (page > 1) handlePageChange(page - 1);
    };

    const handleNext = () => {
        if (hasMore) handlePageChange(page + 1);
    };

    const getTitle = () => {
        if (query) return `Resultados para "${query}"`;
        if (genres) return `Género: ${genres}`;
        if (tags) return `Etiqueta: ${tags}`;
        if (publishers) return `Editor: ${publishers}`;
        return 'Todos los juegos';
    };

    if (error) return <div className="text-white text-center mt-10">Error: {error}</div>;

    return (
        <div className="min-h-screen bg-gray-900 text-white py-8">
            <div className="container mx-auto px-4">
                <h1 className="text-3xl font-bold mb-8 border-l-4 border-purple-500 pl-4">
                    {getTitle()}
                </h1>

                {isLoading ? (
                    <div className="flex justify-center items-center h-64">
                        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
                    </div>
                ) : (
                    <>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                            {displayGames.length > 0 ? (
                                displayGames.map((game) => (
                                    <GameCard key={game.id} game={game} />
                                ))
                            ) : (
                                <div className="col-span-full text-center py-12 text-gray-500">
                                    No se encontraron juegos. Intenta una búsqueda diferente o cambia los filtros.
                                </div>
                            )}
                        </div>

                        {!query && displayGames.length > 0 && (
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
