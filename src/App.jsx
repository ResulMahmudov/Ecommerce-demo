// App.jsx
import { Routes, Route } from 'react-router-dom';
import Products from './pages/Products';
import Details from './pages/Details';
import NavBar from './components/layout/NavBar';
import Cart from './pages/Cart';

const App = () => {
  return (
   <>
    <NavBar/>
    <Routes>
      <Route path="/" element={<Products />} />
      <Route path="/details/:id" element={<Details />}/>
      <Route path="/cart" element={<Cart/>} />
    </Routes>
   </>
  );
};

export default App;
