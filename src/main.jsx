import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Child from './context/Child'
import MyContext from './context/MyContext'
import Counter from './context/Counter'
import Parent from './context/Parent'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
