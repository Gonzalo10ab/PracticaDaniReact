import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { joinEvent, cancelEvent } from '../redux/slices/eventSlice';

const Events = () => {
    const { allEvents, joinedEvents } = useSelector((state) => state.event);
    const dispatch = useDispatch();

    return (
        <div className="min-h-screen bg-gray-900 text-white py-12">
            <div className="container mx-auto px-4">
                <header className="mb-12 text-center max-w-3xl mx-auto">
                    <h1 className="text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600">
                        Eventos del Mundo Gaming
                    </h1>
                    <p className="text-gray-400 text-lg">
                        Encuentra torneos, lanzamientos y conferencias cerca de ti. ¡Apúntate y no te pierdas nada!
                    </p>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {allEvents.map((event) => {
                        const isJoined = joinedEvents.includes(event.id);
                        return (
                            <div key={event.id} className="bg-gray-800 rounded-2xl overflow-hidden border border-gray-700 flex flex-col md:flex-row shadow-xl hover:shadow-purple-500/10 transition-all group h-full">
                                <div className="md:w-2/5 relative h-64 overflow-hidden shrink-0">
                                    <img
                                        src={event.image}
                                        alt={event.title}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent md:hidden" />
                                </div>
                                <div className="p-6 md:w-3/5 flex flex-col justify-between overflow-hidden">
                                    <div>
                                        <h2 className="text-2xl font-bold mb-2 text-white group-hover:text-purple-400 transition-colors truncate">{event.title}</h2>
                                        <div className="flex items-center gap-2 text-gray-400 mb-3">
                                            <svg className="w-4 h-4 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                            </svg>
                                            <span className="text-sm font-medium truncate">{event.location}</span>
                                        </div>
                                        <p className="text-gray-400 text-sm line-clamp-3 leading-relaxed">
                                            {event.description}
                                        </p>
                                    </div>
                                    <button
                                        onClick={() => isJoined ? dispatch(cancelEvent(event.id)) : dispatch(joinEvent(event.id))}
                                        className={`w-full py-3 mt-4 rounded-xl font-bold transition-all shrink-0 ${isJoined
                                            ? 'bg-transparent border border-red-500 text-red-500 hover:bg-red-500 hover:text-white'
                                            : 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white hover:from-purple-700 hover:to-indigo-700 shadow-lg shadow-purple-900/40'
                                            }`}
                                    >
                                        {isJoined ? 'Cancelar Participación' : 'Apuntarme al Evento'}
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default Events;
