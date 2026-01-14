import { useContext, useEffect } from 'react'
import './App.css'
import Header from './Components/Header'
import { ShoppingContext} from './Components/context/ShoppingContext'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import Home from './Components/Home'
import Product from './Components/Product'
import Cart from './Components/Cart'
import Main from "./Components/Main"
import Layout from "./Components/Layout"

function App() {
  
  const {fetchData} = useContext(ShoppingContext);
  useEffect(()=>{
     fetchData();
  },[]);
  return (
    <BrowserRouter>
      <Layout>
      <Header />
      <Routes>
         <Route path='/' element = {<Main />}></Route>
         <Route path='/Cart' element ={<Cart />} />
         <Route  path='/product/:id' element = {<Product />}/>
      </Routes>
      </Layout>
    </BrowserRouter>
  )
}

export default App
