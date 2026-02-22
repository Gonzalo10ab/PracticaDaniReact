import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { getPublishers } from '../services/api';

const PublisherSearch = () => {
    const [publishers, setPublishers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchParams, setSearchParams] = useSearchParams();

    const query = searchParams.get('search') || '';
    const page = parseInt(searchParams.get('page') || '1');
    const [hasMore, setHasMore] = useState(true);

    useEffect(() => {
        const fetchPublishers = async () => {
            setLoading(true);
            try {
                const data = await getPublishers(page, query);
                setPublishers(data.results);
                setHasMore(data.next !== null);
            } catch (error) {
                console.error('Error fetching publishers:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchPublishers();
    }, [page, query]);

    const handleSearch = (e) => {
        e.preventDefault();
        const searchTerm = e.target.search.value;
        setSearchParams({ search: searchTerm, page: 1 });
    };

    const handlePageChange = (newPage) => {
        setSearchParams({ search: query, page: newPage });
    };

    return (
        <div className="min-h-screen bg-gray-900 text-white py-8">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
                    <h1 className="text-3xl font-bold border-l-4 border-purple-500 pl-4">
                        Editores (Publishers)
                    </h1>
                    <form onSubmit={handleSearch} className="relative w-full md:w-96">
                        <input
                            type="text"
                            name="search"
                            placeholder="Buscar editor..."
                            defaultValue={query}
                            className="w-full bg-gray-800 text-white px-4 py-2 rounded-full focus:outline-none focus:ring-2 focus:ring-purple-500"
                        />
                        <button type="submit" className="absolute right-3 top-2 text-gray-400">
                            🔍
                        </button>
                    </form>
                </div>

                {loading ? (
                    <div className="flex justify-center items-center h-64">
                        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
                    </div>
                ) : (
                    <>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {publishers.length > 0 ? (
                                publishers.map((pub) => (
                                    <Link
                                        key={pub.id}
                                        to={`/publisher/${pub.slug}`}
                                        className="bg-gray-800 rounded-xl overflow-hidden hover:scale-105 transition-transform border border-gray-700 hover:border-purple-500 group"
                                    >
                                        <div className="h-40 overflow-hidden bg-gray-700">
                                            {pub.image_background ? (
                                                <img
                                                    src={pub.image_background}
                                                    alt={pub.name}
                                                    className="w-full h-full object-cover group-hover:opacity-80 transition-opacity"
                                                />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center text-gray-500">
                                                    Sin imagen
                                                </div>
                                            )}
                                        </div>
                                        <div className="p-4">
                                            <h2 className="text-lg font-bold group-hover:text-purple-400 truncate">
                                                {pub.name}
                                            </h2>
                                            <p className="text-sm text-gray-400">
                                                {pub.games_count} juegos
                                            </p>
                                        </div>
                                    </Link>
                                ))
                            ) : (
                                <div className="col-span-full text-center py-12 text-gray-500">
                                    No se encontraron editores.
                                </div>
                            )}
                        </div>

                        {publishers.length > 0 && (
                            <div className="flex justify-center mt-12 gap-4">
                                <button
                                    onClick={() => handlePageChange(page - 1)}
                                    disabled={page === 1}
                                    className={`px-6 py-2 rounded-full font-semibold transition-all ${page === 1
                                        ? 'bg-gray-800 text-gray-600 cursor-not-allowed'
                                        : 'bg-purple-600 hover:bg-purple-700 text-white shadow-lg'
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
                                        : 'bg-purple-600 hover:bg-purple-700 text-white shadow-lg'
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

export default PublisherSearch;
