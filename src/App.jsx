
import './App.css'
import {Router, Route, Routes, BrowserRouter, Outlet } from 'react-router-dom'
import Nav from './components/Nav'
import Home from './components/Home'
import Header from './components/Header'
import Product from './components/Product'

const MainLayout = () => {
    return (
  <div className='app-wrapper'>
    <Nav />
    <Header />
    <main className='main-content'>
      <Outlet />
    </main>
  </div>)
}

const ProductLayout = () => {
    return (
        <div className='app-wrapper'>
            <Nav />
            <main className='main-content'>
                <Outlet />
            </main>
        </div>
    )
}


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path='/'element={<Home />}/>
        </Route>
        <Route element={<ProductLayout />}>
          <Route path='/products/:id' element={<Product />}/>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
