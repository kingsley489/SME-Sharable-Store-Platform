import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import CreateStore from './pages/CreateStore';
import Products from './pages/Products';
import Settings from './pages/Settings';
import ProductDetail from './pages/ProductDetail';
import PublicStore from './pages/PublicStore';
import PublicProductDetail from './pages/PublicProductDetail';

function App() {
  return (
    <Router basename="/SME-Sharable-Store-Platform">
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/create-store" element={<CreateStore />} />
        <Route path="/products" element={<Products />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/store" element={<PublicStore />} />
        <Route path="/store/product/:id" element={<PublicProductDetail />} />
      </Routes>
    </Router>
  );
}

export default App;