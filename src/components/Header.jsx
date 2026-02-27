import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Header = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [showUserMenu, setShowUserMenu] = useState(false);
    const navigate = useNavigate();

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchTerm.trim()) {
            navigate(`/games?search=${searchTerm}`);
            setSearchTerm('');
        }
    };

    return (
        <header className="bg-gray-900 text-white shadow-lg sticky top-0 z-50 border-b border-gray-800">
            <div className="container mx-auto px-4 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
                <Link to="/" className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600 hover:opacity-80 transition-opacity">
                    GameVault
                </Link>

                <nav className="flex items-center gap-6">
                    <Link to="/" className="hover:text-purple-400 transition-colors font-medium">Inicio</Link>
                    <Link to="/games" className="hover:text-purple-400 transition-colors font-medium">Juegos</Link>
                    <Link to="/events" className="hover:text-purple-400 transition-colors font-medium">Eventos</Link>
                </nav>

                <div className="flex items-center gap-4 w-full md:w-auto">
                    <form onSubmit={handleSearch} className="relative flex-grow md:w-64">
                        <input
                            type="text"
                            placeholder="Buscar juegos..."
                            className="w-full bg-gray-800 rounded-full py-2 px-4 pl-10 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all text-sm border border-gray-700"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        <svg className="w-4 h-4 absolute left-3 top-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </form>

                    <div className="relative">
                        <button
                            onClick={() => setShowUserMenu(!showUserMenu)}
                            className="bg-gray-800 p-2 rounded-full hover:bg-gray-700 border border-gray-700 transition-colors focus:ring-2 focus:ring-purple-500"
                            aria-label="Usuario"
                        >
                            <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                        </button>

                        {showUserMenu && (
                            <div className="absolute right-0 mt-2 w-48 bg-gray-800 border border-gray-700 rounded-xl shadow-2xl py-2 z-[60]">
                                <div className="px-4 py-2 border-b border-gray-700 mb-1">
                                    <p className="text-sm font-semibold text-white">Prueba Usuario</p>
                                    <p className="text-xs text-gray-400">usuario@ejemplo.com</p>
                                </div>
                                <Link
                                    to="/my-favorites"
                                    className="block px-4 py-2 text-sm text-gray-300 hover:bg-purple-600 hover:text-white transition-colors"
                                    onClick={() => setShowUserMenu(false)}
                                >
                                    Mis Favoritos
                                </Link>
                                <Link
                                    to="/my-events"
                                    className="block px-4 py-2 text-sm text-gray-300 hover:bg-purple-600 hover:text-white transition-colors"
                                    onClick={() => setShowUserMenu(false)}
                                >
                                    Mis Eventos
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
