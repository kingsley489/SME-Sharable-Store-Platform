import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../components/DashboardLayout';

function ProductDetail() {
  const navigate = useNavigate();

  const productImages = [
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
    'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500',
    'https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=500',
  ];

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 md:py-8">
        {/* Back Button */}
        <button
          onClick={() => navigate('/products')}
          className="flex items-center text-foreground-light hover:text-primary mb-4 sm:mb-6 transition-colors text-sm sm:text-base"
        >
          <svg className="w-4 h-4 sm:w-5 sm:h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Products
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
          {/* Product Images */}
          <div>
            <div className="bg-white rounded-xl border border-border-light overflow-hidden mb-4">
              <img
                src={productImages[0]}
                alt="Product"
                className="w-full aspect-square object-cover"
              />
            </div>
            <div className="grid grid-cols-3 gap-2 sm:gap-4">
              {productImages.map((image, index) => (
                <div key={index} className="bg-white rounded-lg border border-border-light overflow-hidden cursor-pointer hover:border-primary transition-colors">
                  <img
                    src={image}
                    alt={`Product ${index + 1}`}
                    className="w-full aspect-square object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Product Details */}
          <div className="bg-white rounded-xl border border-border-light p-4 sm:p-6 md:p-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground-light mb-3 sm:mb-4">Wireless Headphones</h2>
            <p className="text-3xl sm:text-4xl font-bold text-primary mb-4 sm:mb-6">₦25,000</p>

            <div className="mb-4 sm:mb-6">
              <h3 className="text-sm font-medium text-foreground-light mb-2">Description</h3>
              <p className="text-subtle-light leading-relaxed text-sm sm:text-base">
                Premium wireless headphones with noise cancellation technology. 
                Enjoy crystal clear sound quality and comfortable fit for extended listening sessions. 
                Features include 30-hour battery life, quick charging, and premium build quality.
              </p>
            </div>

            <div className="mb-4 sm:mb-6">
              <h3 className="text-sm font-medium text-foreground-light mb-2">Stock Status</h3>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs sm:text-sm font-medium bg-green-100 text-green-800">
                In Stock
              </span>
            </div>

            <div className="mb-6 sm:mb-8">
              <h3 className="text-sm font-medium text-foreground-light mb-2">Category</h3>
              <p className="text-subtle-light text-sm sm:text-base">Electronics</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-6 sm:mt-8">
              <button className="flex-1 bg-primary text-white px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg font-medium hover:bg-opacity-90 transition-colors text-sm sm:text-base">
                Edit Product
              </button>
              <button className="flex-1 bg-red-50 text-red-600 px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg font-medium hover:bg-red-100 transition-colors text-sm sm:text-base">
                Delete Product
              </button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default ProductDetail;