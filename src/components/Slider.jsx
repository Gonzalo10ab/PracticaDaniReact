import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Slider = ({ games }) => {
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrent((prev) => (prev + 1) % games.length);
        }, 5000);
        return () => clearInterval(timer);
    }, [games.length]);

    if (!games || games.length === 0) return null;

    return (
        <div className="relative h-[500px] w-full overflow-hidden rounded-2xl shadow-2xl mb-12 group">
            {games.map((game, index) => (
                <div
                    key={game.id}
                    className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === current ? 'opacity-100 z-10' : 'opacity-0 z-0'
                        }`}
                >
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent z-10" />
                    <img
                        src={game.background_image}
                        alt={game.name}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-0 left-0 right-0 p-8 z-20 transform transition-transform duration-500 translate-y-4 group-hover:translate-y-0">
                        <div className="container mx-auto">
                            <h2 className="text-4xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg">
                                {game.name}
                            </h2>
                            <div className="flex items-center gap-4 mb-6">
                                <span className="px-3 py-1 bg-green-500 text-black font-bold rounded text-sm">
                                    Metascore: {game.metacritic}
                                </span>
                                <span className="px-3 py-1 bg-white/20 backdrop-blur-md text-white rounded text-sm border border-white/30">
                                    {game.released}
                                </span>
                            </div>
                            <Link
                                to={`/game/${game.id}`}
                                className="inline-block bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-8 rounded-full transition-all hover:scale-105 shadow-lg hover:shadow-purple-500/30"
                            >
                                Ver Detalles
                            </Link>
                        </div>
                    </div>
                </div>
            ))}

            <div className="absolute bottom-4 right-4 z-30 flex gap-2">
                {games.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrent(index)}
                        className={`w-3 h-3 rounded-full transition-all ${index === current ? 'bg-purple-500 w-8' : 'bg-white/50 hover:bg-white'
                            }`}
                    />
                ))}
            </div>
        </div>
    );
};

export default Slider;
