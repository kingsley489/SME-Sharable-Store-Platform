import { useNavigate, useParams } from 'react-router-dom';

function PublicProductDetail() {
  const navigate = useNavigate();
  const { id } = useParams();

  // Mock product data - in real app, this would come from an API
  const product = {
    name: "Lavender Bliss Soap",
    price: "$8.99",
    description: [
      "Indulge in the calming essence of our Lavender Bliss Soap, handcrafted with natural lavender oil and shea butter for a soothing and moisturizing experience. Perfect for a relaxing bath or a gentle cleanse, this soap leaves your skin feeling soft and refreshed.",
      "Each bar is carefully made with love and attention to detail, ensuring a luxurious and aromatic treat for your senses."
    ],
    images: [
      "https://images.unsplash.com/photo-1598662957477-efbfa05c1e0b?w=600",
      "https://images.unsplash.com/photo-1600428877938-8c856034e428?w=300",
      "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=300"
    ]
  };

  return (
    <div className="min-h-screen bg-background-light">
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          {/* Image Gallery */}
          <div className="grid grid-cols-6 grid-rows-3 gap-2">
            {/* Main large image */}
            <div 
              className="col-span-6 row-span-3 bg-center bg-no-repeat bg-cover rounded-lg"
              style={{
                backgroundImage: `url('${product.images[0]}')`,
                minHeight: '300px'
              }}
            ></div>
            
            {/* Small image 1 */}
            <div 
              className="col-span-3 row-start-4 bg-center bg-no-repeat bg-cover rounded-lg"
              style={{
                backgroundImage: `url('${product.images[1]}')`,
                minHeight: '150px'
              }}
            ></div>
            
            {/* Small image 2 */}
            <div 
              className="col-span-3 row-start-4 bg-center bg-no-repeat bg-cover rounded-lg"
              style={{
                backgroundImage: `url('${product.images[2]}')`,
                minHeight: '150px'
              }}
            ></div>
          </div>

          {/* Product Details */}
          <div className="flex flex-col justify-center">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              {product.name}
            </h1>
            <p className="text-2xl font-bold text-primary mb-4">{product.price}</p>
            
            <div className="prose prose-lg text-gray-600 max-w-none mb-6">
              {product.description.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-auto pt-6">
              <button className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-primary text-white font-bold rounded-lg hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-colors">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                <span>Inquire about Product</span>
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default PublicProductDetail;