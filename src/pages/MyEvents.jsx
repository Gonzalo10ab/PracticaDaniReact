import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { cancelEvent } from '../redux/slices/eventSlice';
import { Link } from 'react-router-dom';

const MyEvents = () => {
    const { allEvents, joinedEvents } = useSelector((state) => state.event);
    const dispatch = useDispatch();

    const userEvents = allEvents.filter(event => joinedEvents.includes(event.id));

    return (
        <div className="min-h-screen bg-gray-900 text-white py-12">
            <div className="container mx-auto px-4">
                <header className="mb-10">
                    <h1 className="text-4xl font-bold text-white mb-2">Mis Eventos</h1>
                    <p className="text-gray-400">Eventos en los que estás participando.</p>
                </header>

                {userEvents.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {userEvents.map((event) => (
                            <div key={event.id} className="bg-gray-800 rounded-2xl overflow-hidden border border-gray-700 flex flex-col sm:flex-row shadow-xl hover:shadow-purple-500/10 transition-all group h-full">
                                <div className="sm:w-2/5 relative h-64 overflow-hidden shrink-0">
                                    <img
                                        src={event.image}
                                        alt={event.title}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent sm:hidden" />
                                </div>
                                <div className="p-6 sm:w-3/5 flex flex-col justify-between overflow-hidden">
                                    <div>
                                        <h2 className="text-xl font-bold mb-2 text-white group-hover:text-purple-400 transition-colors truncate">{event.title}</h2>
                                        <div className="flex items-center gap-2 text-gray-400 mb-4 text-sm font-medium">
                                            <svg className="w-4 h-4 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                            </svg>
                                            <span className="truncate">{event.location}</span>
                                        </div>
                                        <p className="text-gray-400 text-sm line-clamp-2 leading-relaxed min-h-[3rem]">
                                            {event.description}
                                        </p>
                                    </div>
                                    <button
                                        onClick={() => dispatch(cancelEvent(event.id))}
                                        className="w-full py-2.5 px-4 mt-4 rounded-xl font-bold border border-red-500/50 text-red-500 hover:bg-red-500 hover:text-white transition-all text-sm shadow-lg shadow-red-900/10 shrink-0"
                                    >
                                        Cancelar Participación
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="bg-gray-800 rounded-2xl p-12 text-center border border-gray-700">
                        <div className="w-20 h-20 bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-6 text-purple-500">
                            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                        </div>
                        <h2 className="text-2xl font-bold mb-4">No estás apuntado a ningún evento</h2>
                        <p className="text-gray-400 mb-8 max-w-md mx-auto">Descubre qué está pasando en la comunidad y reserva tu sitio.</p>
                        <Link to="/events" className="inline-block bg-purple-600 text-white px-8 py-3 rounded-full font-bold hover:bg-purple-700 transition-colors">
                            Ver eventos disponibles
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
};

export default MyEvents;
