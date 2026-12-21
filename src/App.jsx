import MainMenu from './screens/MainMenu/MainMenu'
import Lobby from './screens/Lobby/Lobby'
import { useState } from 'react'

function App() {
  const [screen, setScreen] = useState('menu')
  if (screen === 'lobby') {
    return <Lobby onBack={() => setScreen('menu')}/>
  }
    return <MainMenu onNewGame ={() => setScreen('lobby')}/>
  
}


export default App