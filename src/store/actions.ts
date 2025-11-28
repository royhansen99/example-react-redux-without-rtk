import type { ThunkAction } from './'; 
import { setName, setTitle, setLocation, setEmail } from './basic.reducer';
import { setGithub, setLinkedin } from './socials.reducer';

// An example thunk-action which provides the ability to do side-effects
// by dispatching this single thunk-action.
// A thunk-action can dispatch multiple actions across different 'state slices'.
export const thunkResetAll = (): ThunkAction => (dispatch, getState) =>
{
  dispatch(setName(''));
  dispatch(setTitle(''));
  dispatch(setLocation(''));
  dispatch(setEmail(''));
  dispatch(setGithub(''));
  dispatch(setLinkedin(''));
};
