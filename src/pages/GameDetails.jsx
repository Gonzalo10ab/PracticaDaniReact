import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getGameDetails } from '../services/api';

const GameDetails = () => {
    const { id } = useParams();
    const [game, setGame] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isFavorite, setIsFavorite] = useState(false);

    useEffect(() => {
        const fetchDetails = async () => {
            try {
                const data = await getGameDetails(id);
                setGame(data);
            } catch (error) {
                console.error('Error fetching details:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchDetails();
    }, [id]);

    const toggleFavorite = () => {
        setIsFavorite(!isFavorite);
    };

    if (loading) return (
        <div className="min-h-screen bg-gray-900 flex justify-center items-center">
            <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-purple-500"></div>
        </div>
    );

    if (!game) return <div className="text-white text-center mt-10">Juego no encontrado</div>;

    const publisher = game.publishers?.[0];

    return (
        <div className="min-h-screen bg-gray-900 text-white">
            <div className="relative h-[60vh] w-full">
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent z-10" />
                <img src={game.background_image} alt={game.name} className="w-full h-full object-cover" />
                <div className="absolute bottom-0 left-0 right-0 p-8 z-20">
                    <div className="container mx-auto">
                        <h1 className="text-5xl font-bold mb-4 drop-shadow-xl">{game.name}</h1>
                        <div className="flex gap-4">
                            <button
                                onClick={toggleFavorite}
                                className={`px-6 py-2 rounded-full font-semibold transition-all ${isFavorite ? 'bg-pink-600 text-white' : 'bg-gray-800 text-gray-300 hover:bg-gray-700'}`}
                            >
                                {isFavorite ? '♥ Favorito' : '♡ Añadir a favoritos'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    <div className="md:col-span-2 space-y-8">
                        <div>
                            <h2 className="text-2xl font-bold mb-4 text-purple-400">Acerca de</h2>
                            <div className="text-gray-300 leading-relaxed space-y-4" dangerouslySetInnerHTML={{ __html: game.description }} />
                        </div>

                        <div>
                            <h2 className="text-2xl font-bold mb-4 text-purple-400">Plataformas</h2>
                            <div className="flex flex-wrap gap-2">
                                {game.platforms?.map(({ platform }) => (
                                    <span key={platform.id} className="bg-gray-800 border border-gray-700 px-3 py-1 rounded text-sm text-gray-300">
                                        {platform.name}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
                            <h3 className="text-xl font-bold mb-4 border-b border-gray-700 pb-2">Información</h3>
                            <div className="space-y-4">
                                <div className="flex justify-between">
                                    <span className="text-gray-400">Lanzamiento</span>
                                    <span>{game.released}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-400">Metascore</span>
                                    <span className={`font-bold ${game.metacritic >= 75 ? 'text-green-400' : 'text-yellow-400'}`}>
                                        {game.metacritic || 'N/A'}
                                    </span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-400">Valoración</span>
                                    <span>{game.rating} / 5</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-400">Tiempo de juego</span>
                                    <span>{game.playtime} horas</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-400">Editor</span>
                                    {publisher ? (
                                        <Link
                                            to={`/publisher/${publisher.slug || publisher.id}`}
                                            className="text-purple-400 hover:text-purple-300 hover:underline transition-colors"
                                        >
                                            {publisher.name}
                                        </Link>
                                    ) : (
                                        <span>N/A</span>
                                    )}
                                </div>
                            </div>
                        </div>

                        <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
                            <h3 className="text-xl font-bold mb-4 border-b border-gray-700 pb-2">Géneros</h3>
                            <div className="flex flex-wrap gap-2">
                                {game.genres?.map((genre) => (
                                    <Link
                                        key={genre.id}
                                        to={`/games?genres=${genre.slug}`}
                                        className="text-sm bg-purple-900/30 text-purple-300 px-2 py-1 rounded hover:bg-purple-800/40 transition-colors"
                                    >
                                        {genre.name}
                                    </Link>
                                ))}
                            </div>
                        </div>

                        <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
                            <h3 className="text-xl font-bold mb-4 border-b border-gray-700 pb-2">Etiquetas</h3>
                            <div className="flex flex-wrap gap-2">
                                {game.tags?.slice(0, 15).map((tag) => (
                                    <Link
                                        key={tag.id}
                                        to={`/games?tags=${tag.slug}`}
                                        className="text-xs bg-gray-700 text-gray-400 px-2 py-1 rounded hover:bg-gray-600 hover:text-white transition-colors"
                                    >
                                        {tag.name}
                                    </Link>
                                ))}
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default GameDetails;
