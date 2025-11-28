import { entity } from 'object-recipes';

const initialState = {
  name: 'John Doe',
  title: 'Doctor',
  location: 'Bergen, Norway',
  email: 'example@email.com',
};

export const setName = (name: string) => ({
  type: 'basic.setName', payload: name
}) as const;

export const setTitle = (title: string ) => ({
  type: 'basic.setTitle', payload: title
}) as const;

export const setLocation = (location: string ) => ({
  type: 'basic.setLocation', payload: location 
}) as const;

export const setEmail = (email: string ) => ({
  type: 'basic.setEmail', payload: email
}) as const;

export type BasicAction =
  | ReturnType<typeof setName>
  | ReturnType<typeof setTitle>
  | ReturnType<typeof setLocation>
  | ReturnType<typeof setEmail> ;

export function basicReducer(
  state = initialState,
  action?: BasicAction 
) {
  if(!action) return state;

  switch (action.type) {
    case 'basic.setName':
      return entity(state).setPath('name', action.payload).get(); 
    case 'basic.setTitle':
      return entity(state).setPath('title', action.payload).get(); 
    case 'basic.setLocation':
      return entity(state).setPath('location', action.payload).get(); 
    case 'basic.setEmail':
      return entity(state).setPath('email', action.payload).get(); 
    default:
      return state; 
  }
}

export const selectBasic = (state: { basic: typeof initialState }) => state.basic;
