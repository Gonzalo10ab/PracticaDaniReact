const API_KEY = import.meta.env.VITE_RAWG_API_KEY;
const BASE_URL = 'https://api.rawg.io/api';

const fetchFromApi = async (endpoint, params = {}) => {
    const url = new URL(`${BASE_URL}${endpoint}`);
    url.searchParams.append('key', API_KEY);

    Object.keys(params).forEach(key => {
        if (params[key] !== undefined && params[key] !== null) {
            url.searchParams.append(key, params[key]);
        }
    });

    try {
        const response = await fetch(url.toString());
        if (!response.ok) {
            throw new Error(`API Error: ${response.status} ${response.statusText}`);
        }
        return await response.json();
    } catch (error) {
        console.error(`Error fetching ${endpoint}:`, error);
        throw error;
    }
};

export const getPopularGames = async () => {
    return fetchFromApi('/games', {
        dates: '2023-01-01,2024-12-31',
        ordering: '-added',
        page_size: 10,
    });
};

export const searchGames = async (query) => {
    return fetchFromApi('/games', {
        search: query,
        page_size: 20,
    });
};

export const getGameDetails = async (id) => {
    return fetchFromApi(`/games/${id}`);
};

export const getAllGames = async (params = {}) => {
    return fetchFromApi('/games', {
        page: params.page || 1,
        page_size: 20,
        genres: params.genres,
        tags: params.tags,
        publishers: params.publishers,
    });
};

export const getPublishers = async (page = 1, search = '') => {
    return fetchFromApi('/publishers', {
        page: page,
        page_size: 20,
        search: search,
    });
};

export const getPublisherDetails = async (id) => {
    return fetchFromApi(`/publishers/${id}`);
};
