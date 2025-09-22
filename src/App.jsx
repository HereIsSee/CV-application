import { useState } from 'react';
import CV from './components/CV';
import './styles.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <CV />
    </>
  )
}

export default App
