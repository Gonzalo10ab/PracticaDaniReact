import React, { useEffect } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPublisherDetails, fetchAllGames } from '../redux/slices/gameSlice';
import GameCard from '../components/GameCard';

const PublisherDetails = () => {
    const { slug } = useParams();
    const dispatch = useDispatch();
    const { currentPublisher: publisher, allGames: games, loading, loadingGames, error } = useSelector((state) => state.game);
    const [searchParams, setSearchParams] = useSearchParams();

    const page = parseInt(searchParams.get('page') || '1');
    const { hasMore } = useSelector((state) => state.game);

    useEffect(() => {
        dispatch(fetchPublisherDetails(slug));
    }, [slug, dispatch]);

    useEffect(() => {
        dispatch(fetchAllGames({
            publishers: slug,
            page: page
        }));
    }, [slug, page, dispatch]);

    const handlePageChange = (newPage) => {
        setSearchParams({ page: newPage });
        window.scrollTo({ top: 400, behavior: 'smooth' });
    };

    if (loading && !publisher) return (
        <div className="min-h-screen bg-gray-900 flex justify-center items-center">
            <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-purple-500"></div>
        </div>
    );

    if (error) return <div className="text-white text-center mt-10">Error: {error}</div>;
    if (!publisher && !loading) return <div className="text-white text-center mt-10 font-bold">Editor no encontrado</div>;

    return (
        <div className="min-h-screen bg-gray-900 text-white">
            <div className="relative h-64 w-full">
                <div className="absolute inset-0 bg-black/60 z-10" />
                {publisher && (
                    <>
                        <img
                            src={publisher.image_background}
                            alt={publisher.name}
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 flex flex-col justify-center items-center z-20">
                            <h1 className="text-5xl font-extrabold drop-shadow-2xl text-center px-4">
                                {publisher.name}
                            </h1>
                            <p className="mt-4 text-gray-300 font-medium">
                                {publisher.games_count} Videojuegos publicados
                            </p>
                        </div>
                    </>
                )}
            </div>

            <div className="container mx-auto px-4 py-12">
                <div className="mb-12">
                    <h2 className="text-2xl font-bold mb-6 text-purple-400 border-b border-gray-800 pb-2">
                        Acerca de {publisher?.name}
                    </h2>
                    <div
                        className="text-gray-300 leading-relaxed max-w-4xl prose prose-invert"
                        dangerouslySetInnerHTML={{ __html: publisher?.description }}
                    />
                </div>

                <div>
                    <h2 className="text-2xl font-bold mb-8 text-purple-400 border-b border-gray-800 pb-2">
                        Videojuegos de {publisher?.name}
                    </h2>

                    {loadingGames ? (
                        <div className="flex justify-center py-12">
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
                                    <p className="col-span-full text-center text-gray-500 font-medium">
                                        No se encontraron juegos para este editor.
                                    </p>
                                )}
                            </div>

                            {games.length > 0 && (
                                <div className="flex justify-center mt-12 gap-4">
                                    <button
                                        onClick={() => handlePageChange(page - 1)}
                                        disabled={page === 1}
                                        className={`px-6 py-2 rounded-full font-semibold transition-all ${page === 1
                                            ? 'bg-gray-800 text-gray-600 cursor-not-allowed'
                                            : 'bg-purple-600 hover:bg-purple-700 text-white'
                                            }`}
                                    >
                                        Anterior
                                    </button>
                                    <span className="flex items-center text-gray-400">Página {page}</span>
                                    <button
                                        onClick={() => handlePageChange(page + 1)}
                                        disabled={!hasMore}
                                        className={`px-6 py-2 rounded-full font-semibold transition-all ${!hasMore
                                            ? 'bg-gray-800 text-gray-600 cursor-not-allowed'
                                            : 'bg-purple-600 hover:bg-purple-700 text-white'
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
        </div>
    );
};

export default PublisherDetails;
