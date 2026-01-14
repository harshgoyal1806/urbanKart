import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { ShoppingContextProvider } from './Components/context/ShoppingContext.jsx'

createRoot(document.getElementById('root')).render(
   <ShoppingContextProvider>
         <App />
   </ShoppingContextProvider>
   

)
