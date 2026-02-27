import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import * as api from '../../services/service';

// localStorage helpers
const getStoredFavorites = () => {
    const favorites = localStorage.getItem('favorites');
    return favorites ? JSON.parse(favorites) : [];
};

const saveStoredFavorites = (favorites) => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
};

// Existing Thunks
export const fetchPopularGames = createAsyncThunk(
    'game/fetchPopularGames',
    async (_, { rejectWithValue }) => {
        try {
            const data = await api.getPopularGames();
            return data.results;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

export const fetchGameDetails = createAsyncThunk(
    'game/fetchGameDetails',
    async (id, { rejectWithValue }) => {
        try {
            const data = await api.getGameDetails(id);
            return data;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

export const searchGames = createAsyncThunk(
    'game/searchGames',
    async (query, { rejectWithValue }) => {
        try {
            const data = await api.searchGames(query);
            return data.results;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

// New Thunks
export const fetchAllGames = createAsyncThunk(
    'game/fetchAllGames',
    async (params, { rejectWithValue }) => {
        try {
            const data = await api.getAllGames(params);
            return data;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

export const fetchPublishers = createAsyncThunk(
    'game/fetchPublishers',
    async ({ page, query }, { rejectWithValue }) => {
        try {
            const data = await api.getPublishers(page, query);
            return data;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

export const fetchPublisherDetails = createAsyncThunk(
    'game/fetchPublisherDetails',
    async (slug, { rejectWithValue }) => {
        try {
            const data = await api.getPublisherDetails(slug);
            return data;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

const gameSlice = createSlice({
    name: 'game',
    initialState: {
        popularGames: [],
        searchResults: [],
        allGames: [],
        publishersList: [],
        currentPublisher: null,
        currentGame: null,
        favorites: getStoredFavorites(),
        loading: false,
        loadingGames: false,
        hasMore: true,
        error: null,
    },
    reducers: {
        toggleFavorite: (state, action) => {
            const game = action.payload;
            const index = state.favorites.findIndex(f => f.id === game.id);
            if (index >= 0) {
                state.favorites.splice(index, 1);
            } else {
                state.favorites.push(game);
            }
            saveStoredFavorites(state.favorites);
        },
        resetSearchResults: (state) => {
            state.searchResults = [];
        }
    },
    extraReducers: (builder) => {
        builder
            // Popular Games
            .addCase(fetchPopularGames.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchPopularGames.fulfilled, (state, action) => {
                state.loading = false;
                state.popularGames = action.payload;
            })
            .addCase(fetchPopularGames.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            // Game Details
            .addCase(fetchGameDetails.pending, (state) => {
                state.loading = true;
                state.currentGame = null;
                state.error = null;
            })
            .addCase(fetchGameDetails.fulfilled, (state, action) => {
                state.loading = false;
                state.currentGame = action.payload;
            })
            .addCase(fetchGameDetails.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            // Search Games
            .addCase(searchGames.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(searchGames.fulfilled, (state, action) => {
                state.loading = false;
                state.searchResults = action.payload;
            })
            .addCase(searchGames.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            // All Games (Paginated/Filtered)
            .addCase(fetchAllGames.pending, (state) => {
                state.loadingGames = true;
                state.error = null;
            })
            .addCase(fetchAllGames.fulfilled, (state, action) => {
                state.loadingGames = false;
                state.allGames = action.payload.results;
                state.hasMore = action.payload.next !== null;
            })
            .addCase(fetchAllGames.rejected, (state, action) => {
                state.loadingGames = false;
                state.error = action.payload;
            })
            // Publishers
            .addCase(fetchPublishers.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchPublishers.fulfilled, (state, action) => {
                state.loading = false;
                state.publishersList = action.payload.results;
                state.hasMore = action.payload.next !== null;
            })
            .addCase(fetchPublishers.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            // Publisher Details
            .addCase(fetchPublisherDetails.pending, (state) => {
                state.loading = true;
                state.currentPublisher = null;
                state.error = null;
            })
            .addCase(fetchPublisherDetails.fulfilled, (state, action) => {
                state.loading = false;
                state.currentPublisher = action.payload;
            })
            .addCase(fetchPublisherDetails.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    }
});

export const { toggleFavorite, resetSearchResults } = gameSlice.actions;
export default gameSlice.reducer;
