import { configureStore } from '@reduxjs/toolkit';
import gameReducer from './slices/gameSlice';
import eventReducer from './slices/eventSlice';

const store = configureStore({
    reducer: {
        game: gameReducer,
        event: eventReducer,
    },
});

export default store;
