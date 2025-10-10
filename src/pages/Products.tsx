import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import ProductCard from '../components/ProductCard';
import AddProductCard from '../components/AddProductCard';
import EditProductModal from '../components/EditProductModal';
import AddProductModal from '../components/AddProductModal';

interface Product {
  id: number;
  title: string;
  description: string;
  price: string;
  image: string;
}

function Products() {
  const navigate = useNavigate();
  
  const [products, setProducts] = useState<Product[]>([
    {
      id: 1,
      title: "Organic Cotton T-Shirt",
      description: "Comfortable and sustainable",
      price: "$24.99",
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300"
    },
    {
      id: 2,
      title: "Handmade Leather Wallet",
      description: "Durable and stylish",
      price: "$49.99",
      image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=300"
    },
    {
      id: 3,
      title: "Ceramic Coffee Mug",
      description: "Hand-painted, perfect for coffee",
      price: "$19.99",
      image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=300"
    },
    {
      id: 4,
      title: "Scented Soy Candle",
      description: "Eco-friendly with essential oils",
      price: "$29.99",
      image: "https://images.unsplash.com/photo-1602874801007-dfcf9d19eb67?w=300"
    },
    {
      id: 5,
      title: "Artisan Soap Bar",
      description: "Handcrafted with natural ingredients",
      price: "$9.99",
      image: "https://images.unsplash.com/photo-1598662957477-efbfa05c1e0b?w=300"
    }
  ]);

  const [isSidebarOpen, setIsSidebarOpen] = useState(false); // Start closed on mobile
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const handleEditProduct = (product: Product) => {
    setSelectedProduct(product);
    setIsEditModalOpen(true);
  };

  const handleCloseEditModal = () => {
    setIsEditModalOpen(false);
    setSelectedProduct(null);
  };

  const handleOpenAddModal = () => {
    setIsAddModalOpen(true);
  };

  const handleCloseAddModal = () => {
    setIsAddModalOpen(false);
  };

  const handleAddProduct = (newProduct: { title: string; description: string; price: string; image: string }) => {
    const product: Product = {
      id: products.length + 1,
      ...newProduct
    };
    setProducts([...products, product]);
  };

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className="flex h-screen bg-background-light overflow-hidden">
      {/* Sidebar */}
      <Sidebar isOpen={isSidebarOpen} onToggle={toggleSidebar} />

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header - Fully Responsive */}
        <header className="flex items-center justify-between p-2 sm:p-3 md:p-4 border-b border-gray-200 bg-white">
          <div className="flex items-center gap-2 sm:gap-3 md:gap-4 flex-1">
            {/* Hamburger Toggle Button */}
            <button 
              onClick={toggleSidebar}
              className="p-1.5 sm:p-2 hover:bg-gray-100 rounded-lg transition-colors"
              aria-label="Toggle sidebar"
            >
              <svg className="w-5 h-5 sm:w-6 sm:h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            
            <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 truncate">Products</h2>
          </div>
          
          <div className="flex items-center gap-1.5 sm:gap-2 md:gap-3 lg:gap-4">
            {/* Preview Store Button - Hidden on small mobile */}
            <button 
              onClick={() => navigate('/store')}
              className="hidden xs:block px-2 sm:px-3 md:px-4 py-1.5 sm:py-2 bg-primary/20 text-primary font-semibold rounded-lg text-xs sm:text-sm hover:bg-primary/30 transition-colors whitespace-nowrap"
            >
              Preview
            </button>
            
            {/* Publish Button */}
            <button className="px-2 sm:px-3 md:px-4 py-1.5 sm:py-2 bg-primary text-white font-semibold rounded-lg text-xs sm:text-sm hover:bg-opacity-90 transition-colors whitespace-nowrap">
              Publish
            </button>
            
            {/* Profile Button */}
            <button 
              onClick={() => navigate('/settings')}
              className="w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10 rounded-full bg-gray-300 hover:bg-gray-400 transition-colors cursor-pointer flex-shrink-0"
            ></button>
          </div>
        </header>

        {/* Products Grid - Responsive */}
        <div className="flex-1 p-3 sm:p-4 md:p-6 overflow-y-auto">
          <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4 md:gap-6">
            {/* Add New Product Card */}
            <AddProductCard onClick={handleOpenAddModal} />

            {/* Product Cards */}
            {products.map((product) => (
              <ProductCard
                key={product.id}
                id={product.id}
                title={product.title}
                description={product.description}
                price={product.price}
                image={product.image}
                onEdit={() => handleEditProduct(product)}
              />
            ))}
          </div>
        </div>
      </main>

      {/* Edit Product Modal */}
      <EditProductModal
        isOpen={isEditModalOpen}
        onClose={handleCloseEditModal}
        product={selectedProduct}
      />

      {/* Add Product Modal */}
      <AddProductModal
        isOpen={isAddModalOpen}
        onClose={handleCloseAddModal}
        onAdd={handleAddProduct}
      />
    </div>
  );
}

export default Products;