import { createStore, combineReducers, applyMiddleware } from 'redux';
import type { Store, Reducer } from 'redux'; 
import { useSelector, useDispatch } from 'react-redux';
import type { TypedUseSelectorHook } from 'react-redux';
import { persistReducer, persistStore } from 'redux-persist';
// import storage from 'redux-persist/lib/storage/session';
import storage from 'redux-persist/lib/storage';
import { thunk } from 'redux-thunk'
import type { ThunkMiddleware } from 'redux-thunk'
import { createStateSyncMiddleware, initMessageListener } from 'redux-state-sync';
import { composeWithDevTools } from '@redux-devtools/extension';
import { basicReducer } from './basic.reducer';
import type { BasicAction } from './basic.reducer';
import { socialsReducer } from './socials.reducer';
import type { SocialsAction } from './socials.reducer';

type RootState = {
  basic: ReturnType<typeof basicReducer>
  socials: ReturnType<typeof socialsReducer>
};

type Actions = BasicAction | SocialsAction;

export type ThunkAction = (
  dispatch: (action: Actions) => void,
  getState: () => RootState
) => void;

const persistConfig = {
  key: 'root',
  storage: storage,
  blacklist: []
}

const rootReducer = combineReducers({
  basic: basicReducer,
  socials: socialsReducer
});

const persistRootReducer = persistReducer(
  persistConfig,
  rootReducer as unknown as Reducer<RootState, Actions>
);

// For crosstab-sync ignore persist actions.
const syncConfig = {
  blacklist: [
    'persist/FLUSH',
    'persist/REHYDRATE',
    'persist/PAUSE',
    'persist/PERSIST',
    'persist/PURGE',
    'persist/REGISTER',
  ],
};

export const store: Store = createStore(
  persistRootReducer,
  undefined, // preloadedstate
  composeWithDevTools(
    applyMiddleware(
      createStateSyncMiddleware(syncConfig) as ThunkMiddleware<RootState, Actions>,
      thunk
    )
  )
);

initMessageListener(store);

export const persistor = persistStore(store);

export const useAppSelector: TypedUseSelectorHook<ReturnType<typeof store.getState>> =
  useSelector;

export const useAppDispatch = useDispatch as () => (action: Actions | ThunkAction) => void;

export type AppDispatch = ReturnType<typeof useAppDispatch>;
