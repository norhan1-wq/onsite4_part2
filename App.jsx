import React from 'react';
import { Routes, Route } from 'react-router-dom';
import ProductContextProvider from './context/ProductContext'; 
import Navbar from './componant/Navbar';
import Footer from './componant/Footer';
import Home from './componant/Home';
import ProductList from './componant/ProductList';
import About from './componant/About';
import Contact from './componant/Contact';
import NotFound from './componant/NotFound';
import Details from './componant/Details';
import  {Offline,Online}  from 'react-detect-offline';


function App() {
  return (
    <ProductContextProvider> 
      <Navbar />
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Home />} />
         <Route path="/products" element={
          <Online>
            <ProductList/>
            </Online>} />

          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />

          <Route path="/details/:id" element={
            <Online><Details /></Online>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
      <Offline>
        <div className="offline-bunner text-center p-2" style={{background:"red" ,color :"white"}}>
          <p>ypu are current offline - please  check your internet </p>

        </div>
      </Offline>
      <Footer />
    </ProductContextProvider>
  );
}

export default App;
