import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Logo from '../components/Logo';

function CreateStore() {
  const [storeName, setStoreName] = useState('');
  const [storeDescription, setStoreDescription] = useState('');
  const [logo, setLogo] = useState<File | null>(null);
  const [errors, setErrors] = useState({
    storeName: '',
    storeDescription: ''
  });
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    const newErrors = {
      storeName: '',
      storeDescription: ''
    };

    if (!storeName.trim()) {
      newErrors.storeName = 'Store name is required';
    } else if (storeName.length < 3) {
      newErrors.storeName = 'Store name must be at least 3 characters';
    }

    if (!storeDescription.trim()) {
      newErrors.storeDescription = 'Store description is required';
    } else if (storeDescription.length < 10) {
      newErrors.storeDescription = 'Description must be at least 10 characters';
    }

    setErrors(newErrors);

    // If no errors, proceed
    if (!newErrors.storeName && !newErrors.storeDescription) {
      navigate('/products');
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setLogo(e.target.files[0]);
    }
  };

  return (
    <div className="bg-background-light font-display text-foreground-light min-h-screen flex flex-col">
      <header className="flex items-center justify-between px-6 py-4 border-b border-border-light bg-white">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 text-primary">
            <Logo />
          </div>
          <h1 className="text-xl font-bold">StoreFront</h1>
        </div>
        <nav className="hidden md:flex items-center gap-6">
          <a className="text-sm font-medium hover:text-primary transition-colors" href="#">Home</a>
          <a className="text-sm font-medium hover:text-primary transition-colors" href="#">Products</a>
          <a className="text-sm font-medium hover:text-primary transition-colors" href="#">Customers</a>
          <a className="text-sm font-medium hover:text-primary transition-colors" href="#">Analytics</a>
        </nav>
        <div className="flex items-center gap-4">
          <button className="w-10 h-10 flex items-center justify-center rounded-full bg-background-light hover:bg-subtle-light/20 transition-colors">
            <svg fill="currentColor" height="20px" viewBox="0 0 256 256" width="20px" xmlns="http://www.w3.org/2000/svg">
              <path d="M140,180a12,12,0,1,1-12-12A12,12,0,0,1,140,180ZM128,72c-22.06,0-40,16.15-40,36v4a8,8,0,0,0,16,0v-4c0-11,10.77-20,24-20s24,9,24,20-10.77,20-24,20a8,8,0,0,0-8,8v8a8,8,0,0,0,16,0v-.72c18.24-3.35,32-17.9,32-35.28C168,88.15,150.06,72,128,72Zm104,56A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"></path>
            </svg>
          </button>
          <div className="w-10 h-10 rounded-full bg-gray-300"></div>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-lg space-y-8">
          <div>
            <h2 className="text-center text-3xl font-bold tracking-tight">Create your store</h2>
            <p className="mt-2 text-center text-sm text-foreground-light/80">
              Set up your online store in just a few minutes.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg border border-border-light space-y-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-medium" htmlFor="store-name">
                  Store name <span className="text-red-500">*</span>
                </label>
                <input
                  className={`w-full px-4 py-3 rounded-lg bg-background-light border ${
                    errors.storeName ? 'border-red-500' : 'border-border-light'
                  } focus:ring-2 focus:ring-primary focus:border-primary placeholder-subtle-light`}
                  id="store-name"
                  placeholder="My Awesome Store"
                  type="text"
                  value={storeName}
                  onChange={(e) => {
                    setStoreName(e.target.value);
                    setErrors({ ...errors, storeName: '' });
                  }}
                />
                {errors.storeName && <p className="text-sm text-red-500 mt-1">{errors.storeName}</p>}
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium" htmlFor="store-description">
                  Store description <span className="text-red-500">*</span>
                </label>
                <textarea
                  className={`w-full px-4 py-3 rounded-lg bg-background-light border ${
                    errors.storeDescription ? 'border-red-500' : 'border-border-light'
                  } focus:ring-2 focus:ring-primary focus:border-primary placeholder-subtle-light resize-none`}
                  id="store-description"
                  placeholder="A brief description of what your store sells."
                  rows={4}
                  value={storeDescription}
                  onChange={(e) => {
                    setStoreDescription(e.target.value);
                    setErrors({ ...errors, storeDescription: '' });
                  }}
                />
                {errors.storeDescription && <p className="text-sm text-red-500 mt-1">{errors.storeDescription}</p>}
              </div>

              <div className="space-y-2">
                <p className="text-sm font-medium">Business logo</p>
                <div className="flex items-center justify-center w-full">
                  <label className="flex flex-col items-center justify-center w-full h-48 border-2 border-border-light border-dashed rounded-xl cursor-pointer bg-background-light hover:bg-background-light/70 transition-colors" htmlFor="logo-upload">
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                      <svg className="w-10 h-10 mb-3 text-subtle-light" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
                      </svg>
                      <p className="mb-2 text-sm font-semibold">Click to upload your logo</p>
                      <p className="text-xs text-subtle-light">PNG, JPG, or GIF (max. 800x400px)</p>
                    </div>
                    <input className="hidden" id="logo-upload" type="file" accept="image/*" onChange={handleFileChange} />
                  </label>
                </div>
                {logo && <p className="text-sm text-primary mt-2">Selected: {logo.name}</p>}
              </div>

              <button
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-colors"
                type="submit"
              >
                Create Store
              </button>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}

export default CreateStore;