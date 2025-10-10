function PublicStore() {
  const products = [
    {
      id: 1,
      name: "Handmade Ceramic Mug",
      price: "$25",
      image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=500"
    },
    {
      id: 2,
      name: "Cozy Knit Scarf",
      price: "$35",
      image: "https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=500"
    },
    {
      id: 3,
      name: "Artisan Soap Set",
      price: "$20",
      image: "https://images.unsplash.com/photo-1598662957477-efbfa05c1e0b?w=500"
    },
    {
      id: 4,
      name: "Wooden Coasters",
      price: "$15",
      image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=500"
    },
    {
      id: 5,
      name: "Scented Candle",
      price: "$18",
      image: "https://images.unsplash.com/photo-1602874801007-dfcf9d19eb67?w=500"
    },
    {
      id: 6,
      name: "Leather Journal",
      price: "$40",
      image: "https://images.unsplash.com/photo-1544816155-12df9643f363?w=500"
    }
  ];

  const handleGoBack = () => {
    window.history.back();
  };

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col bg-background-light">
      <div className="layout-container flex h-full grow flex-col">
        {/* Header */}
        <header className="flex items-center justify-between whitespace-nowrap border-b border-gray-200 px-10 py-4">
          <div className="flex items-center gap-10">
            {/* Back Button */}
            <button
              onClick={handleGoBack}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              title="Go back"
            >
              <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <div className="flex items-center gap-3 text-gray-900">
              <div className="size-6 text-primary">
                <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                  <path 
                    clipRule="evenodd" 
                    d="M12.0799 24L4 19.2479L9.95537 8.75216L18.04 13.4961L18.0446 4H29.9554L29.96 13.4961L38.0446 8.75216L44 19.2479L35.92 24L44 28.7521L38.0446 39.2479L29.96 34.5039L29.9554 44H18.0446L18.04 34.5039L9.95537 39.2479L4 28.7521L12.0799 24Z" 
                    fill="currentColor" 
                    fillRule="evenodd"
                  />
                </svg>
              </div>
              <h2 className="text-xl font-bold">ShopName</h2>
            </div>
            <nav className="hidden md:flex items-center gap-8">
              <a className="text-sm font-medium hover:text-primary transition-colors" href="#">New Arrivals</a>
              <a className="text-sm font-medium hover:text-primary transition-colors" href="#">Best Sellers</a>
              <a className="text-sm font-medium hover:text-primary transition-colors" href="#">Sale</a>
            </nav>
          </div>
          
          <div className="flex flex-1 justify-end items-center gap-4">
            <div className="relative hidden sm:block">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-gray-400" fill="currentColor" height="24px" viewBox="0 0 256 256" width="24px" xmlns="http://www.w3.org/2000/svg">
                  <path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z"></path>
                </svg>
              </div>
              <input 
                className="form-input w-full min-w-40 max-w-64 pl-10 pr-4 py-2 rounded-lg bg-gray-100 text-gray-900 border-transparent focus:border-primary focus:ring-0" 
                placeholder="Search" 
              />
            </div>
            
            <div className="flex gap-2">
              <button className="flex items-center justify-center rounded-lg h-10 w-10 bg-gray-100 hover:bg-primary/10 text-gray-600 hover:text-primary transition-colors">
                <svg fill="currentColor" height="20px" viewBox="0 0 256 256" width="20px" xmlns="http://www.w3.org/2000/svg">
                  <path d="M178,32c-20.65,0-38.73,8.88-50,23.89C116.73,40.88,98.65,32,78,32A62.07,62.07,0,0,0,16,94c0,70,103.79,126.66,108.21,129a8,8,0,0,0,7.58,0C136.21,220.66,240,164,240,94A62.07,62.07,0,0,0,178,32ZM128,206.8C109.74,196.16,32,147.69,32,94A46.06,46.06,0,0,1,78,48c19.45,0,35.78,10.36,42.6,27a8,8,0,0,0,14.8,0c6.82-16.67,23.15-27,42.6-27a46.06,46.06,0,0,1,46,46C224,147.61,146.24,196.15,128,206.8Z"></path>
                </svg>
              </button>
              <button className="flex items-center justify-center rounded-lg h-10 w-10 bg-gray-100 hover:bg-primary/10 text-gray-600 hover:text-primary transition-colors">
                <svg fill="currentColor" height="20px" viewBox="0 0 256 256" width="20px" xmlns="http://www.w3.org/2000/svg">
                  <path d="M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm0,160H40V56H216V200ZM176,88a48,48,0,0,1-96,0,8,8,0,0,1,16,0,32,32,0,0,0,64,0,8,8,0,0,1,16,0Z"></path>
                </svg>
              </button>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 px-4 sm:px-6 lg:px-8 xl:px-40 py-12">
          <div className="max-w-7xl mx-auto">
            {/* Store Profile */}
            <div className="text-center mb-12">
              <div 
                className="mx-auto w-32 h-32 bg-center bg-no-repeat aspect-square bg-cover rounded-full mb-6"
                style={{
                  backgroundImage: "url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=200')"
                }}
              ></div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900">Crafty Creations</h1>
              <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-500">
                Handcrafted goods for your home and life. Discover unique items made with love and care.
              </p>
            </div>

            {/* Featured Products */}
            <div className="border-t border-gray-200 pt-10">
              <h2 className="text-2xl font-bold text-gray-900 mb-8">Featured Products</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {products.map((product) => (
                  <div key={product.id} className="group relative flex flex-col rounded-lg overflow-hidden">
                    <div className="aspect-w-1 aspect-h-1 w-full bg-gray-200">
                      <img 
                        alt={product.name} 
                        className="w-full h-full object-center object-cover group-hover:opacity-75 transition-opacity" 
                        src={product.image} 
                      />
                    </div>
                    <div className="p-4 bg-background-light">
                      <h3 className="text-base font-semibold text-gray-900">
                        <a className="hover:text-primary" href={`/store/product/${product.id}`}>
                          <span className="absolute inset-0"></span>
                          {product.name}
                        </a>
                      </h3>
                      <p className="text-sm text-gray-500">{product.price}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default PublicStore;