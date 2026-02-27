import React from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { toggleFavorite } from '../redux/slices/gameSlice';

const GameCard = ({ game }) => {
    const dispatch = useDispatch();
    const { favorites } = useSelector((state) => state.game);
    const isFavorite = favorites.some(f => f.id === game.id);

    const handleToggleFavorite = (e) => {
        e.preventDefault(); // Prevent Link navigation
        dispatch(toggleFavorite(game));
    };

    return (
        <Link to={`/game/${game.id}`} className="block group">
            <div className="bg-gray-800 rounded-xl overflow-hidden shadow-lg transform transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl h-full flex flex-col border border-gray-700 hover:border-purple-500/50">
                <div className="relative aspect-video overflow-hidden">
                    <img
                        src={game.background_image}
                        alt={game.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        loading="lazy"
                    />
                    <div className="absolute top-2 left-2 flex gap-2 z-10">
                        <button
                            onClick={handleToggleFavorite}
                            className={`p-2 rounded-full backdrop-blur-md transition-all ${isFavorite
                                ? 'bg-pink-500 text-white shadow-[0_0_10px_rgba(236,72,153,0.5)]'
                                : 'bg-black/40 text-gray-300 hover:bg-black/60 hover:text-white'
                                }`}
                            title={isFavorite ? 'Quitar de favoritos' : 'Añadir a favoritos'}
                        >
                            <svg className="w-4 h-4" fill={isFavorite ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                            </svg>
                        </button>
                    </div>
                    <div className="absolute top-2 right-2 bg-black/70 backdrop-blur-sm px-2 py-1 rounded text-sm font-bold text-green-400 border border-green-400/30">
                        {game.metacritic || 'N/A'}
                    </div>
                </div>

                <div className="p-4 flex flex-col flex-grow">
                    <div className="flex justify-between items-start mb-2">
                        <h3 className="text-xl font-bold text-white leading-tight group-hover:text-purple-400 transition-colors">
                            {game.name}
                        </h3>
                    </div>

                    <div className="mt-auto space-y-2">
                        <div className="flex flex-wrap gap-2 text-xs text-gray-400">
                            {game.parent_platforms?.map(({ platform }) => (
                                <span key={platform.id} className="bg-gray-700 px-2 py-0.5 rounded">
                                    {platform.name}
                                </span>
                            ))}
                        </div>

                        <div className="flex justify-between text-sm text-gray-500 pt-3 border-t border-gray-700">
                            <span>Release: {game.released}</span>
                            <span className="flex items-center gap-1">
                                ⭐ {game.rating}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default GameCard;
