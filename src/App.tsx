import './App.css'
import StoreProvider from './store/provider'; 
import { useAppSelector, useAppDispatch } from './store'; 
import { selectBasic, setName, setTitle, setLocation, setEmail } from './store/basic.reducer';
import { selectSocials, setGithub, setLinkedin } from './store/socials.reducer';

function Page() {
  const { name, title, email, location } = useAppSelector(selectBasic);
  const { github, linkedin } = useAppSelector(selectSocials);
  const dispatch = useAppDispatch();

  return (
    <>
      <h1>Example react+redux without redux-toolkit</h1>
      <div className="container"> 
        <div>
          <p><b>Name: </b>{name}</p>
          <p><b>Title: </b>{title}</p>
          <p><b>Email: </b>{email}</p>
          <p><b>Location: </b>{location}</p>
          <p><b>Github: </b>{github}</p>
          <p><b>Linkedin: </b>{linkedin}</p>
        </div>
        <div>
          <p>
            Name:<br />
            <input
              type="text"
              value={name}
              onChange={({ currentTarget }) => {
                dispatch(setName(currentTarget.value))
              }}
            />
          </p>
          <p>
            Title:<br />
            <input
              type="text"
              value={title}
              onChange={({ currentTarget }) => {
                dispatch(setTitle(currentTarget.value))
              }}
            />
          </p>
          <p>
            Email:<br />
            <input
              type="text"
              value={email}
              onChange={({ currentTarget }) => {
                dispatch(setEmail(currentTarget.value))
              }}
            />
          </p>
          <p>
            Location:<br />
            <input
              type="text"
              value={location}
              onChange={({ currentTarget }) => {
                dispatch(setLocation(currentTarget.value))
              }}
            />
          </p>
          <p>
            Github:<br />
            <input
              type="text"
              value={github}
              onChange={({ currentTarget }) => {
                dispatch(setGithub(currentTarget.value))
              }}
            />
          </p>
          <p>
            LinkedIn:<br />
            <input
              type="text"
              value={linkedin}
              onChange={({ currentTarget }) => {
                dispatch(setLinkedin(currentTarget.value))
              }}
            />
          </p>
        </div>
      </div>
    </>
  )
}

function App() {
  return (
    <StoreProvider>
      <Page />
    </StoreProvider>
  )
}

export default App
