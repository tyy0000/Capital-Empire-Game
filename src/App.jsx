import { useState } from 'react'
import './App.css'

function App() {
  const [balance, setBalance] = useState(2500)
  const [message, setMessage] = useState('')
function spendMoney(){
  if (balance >= 500){
    setBalance(prev => prev - 500)
    setMessage('')
  } else {
    setMessage('Недостаточно денег!')
  }
  
}



  return (
    <>
      <h1>Capital Empire</h1>

      <p>Balance:{balance}</p>
      <p>Статус:{message}</p>
      
      <button onClick={() => {
        setBalance(prev => prev + 5000)
        setMessage('')
      }} >
        Пополнить баланс
      </button>

      <button onClick={spendMoney}>
        Списать
      </button>

      <button onClick={() => setBalance(2500)}>
        Вернуть
      </button>
    </>
  )
}

export default App