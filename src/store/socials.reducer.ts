import { entity } from 'object-recipes';

const initialState = {
  github: 'https://github.com/',
  linkedin: 'https://www.linkedin.com/'
};


export const setGithub = (url: string ) => ({
  type: 'socials.setGithub', payload: url
}) as const;

export const setLinkedin = (url: string ) => ({
  type: 'socials.setLinkedin', payload: url
}) as const;

export type SocialsAction =
  | ReturnType<typeof setGithub>
  | ReturnType<typeof setLinkedin>;

export function socialsReducer(
  state = initialState,
  action?: SocialsAction 
) {
  if(!action) return state;

  switch (action.type) {
    case 'socials.setGithub':
      return entity(state).setPath('github', action.payload).get(); 
    case 'socials.setLinkedin':
      return entity(state).setPath('linkedin', action.payload).get(); 
    default:
      return state; 
  }
}

export const selectSocials = (state: { socials: typeof initialState }) =>
  state.socials;
