import { createSlice } from '@reduxjs/toolkit';
import { eventsData } from '../../data/eventsData';

const getJoinedEvents = () => {
    const joined = localStorage.getItem('joinedEvents');
    return joined ? JSON.parse(joined) : [];
};

const saveJoinedEvents = (joined) => {
    localStorage.setItem('joinedEvents', JSON.stringify(joined));
};

const eventSlice = createSlice({
    name: 'event',
    initialState: {
        allEvents: eventsData,
        joinedEvents: getJoinedEvents(),
    },
    reducers: {
        joinEvent: (state, action) => {
            const eventId = action.payload;
            if (!state.joinedEvents.includes(eventId)) {
                state.joinedEvents.push(eventId);
                saveJoinedEvents(state.joinedEvents);
            }
        },
        cancelEvent: (state, action) => {
            const eventId = action.payload;
            state.joinedEvents = state.joinedEvents.filter(id => id !== eventId);
            saveJoinedEvents(state.joinedEvents);
        }
    }
});

export const { joinEvent, cancelEvent } = eventSlice.actions;
export default eventSlice.reducer;
