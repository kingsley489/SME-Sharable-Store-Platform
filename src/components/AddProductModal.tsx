import { useState } from 'react';

interface AddProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (product: {
    title: string;
    description: string;
    price: string;
    image: string;
  }) => void;
}

function AddProductModal({ isOpen, onClose, onAdd }: AddProductModalProps) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    altContact: '',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300'
  });

  const [errors, setErrors] = useState({
    title: '',
    description: '',
    price: ''
  });

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    
    if (errors[e.target.name as keyof typeof errors]) {
      setErrors({
        ...errors,
        [e.target.name]: ''
      });
    }
  };

  const validateForm = () => {
    const newErrors = {
      title: '',
      description: '',
      price: ''
    };

    if (!formData.title.trim()) {
      newErrors.title = 'Product title is required';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    }

    if (!formData.price.trim()) {
      newErrors.price = 'Price is required';
    } else if (isNaN(Number(formData.price))) {
      newErrors.price = 'Price must be a valid number';
    }

    setErrors(newErrors);
    return !newErrors.title && !newErrors.description && !newErrors.price;
  };

  const handleSave = () => {
    if (validateForm()) {
      onAdd({
        title: formData.title,
        description: formData.description,
        price: `$${formData.price}`,
        image: formData.image
      });
      
      setFormData({
        title: '',
        description: '',
        price: '',
        altContact: '',
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300'
      });
      
      setErrors({ title: '', description: '', price: '' });
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200 sticky top-0 bg-white z-10">
          <h3 className="text-xl font-semibold text-gray-900">Add New Product</h3>
        </div>

        <div className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700" htmlFor="product-title">
              Product Title <span className="text-red-500">*</span>
            </label>
            <input
              className={`mt-1 block w-full bg-gray-50 border ${
                errors.title ? 'border-red-500' : 'border-gray-300'
              } rounded-lg shadow-sm focus:ring-primary focus:border-primary sm:text-sm`}
              id="product-title"
              name="title"
              type="text"
              placeholder="e.g., Wireless Headphones"
              value={formData.title}
              onChange={handleChange}
            />
            {errors.title && <p className="mt-1 text-sm text-red-500">{errors.title}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700" htmlFor="product-description">
              Description <span className="text-red-500">*</span>
            </label>
            <textarea
              className={`mt-1 block w-full bg-gray-50 border ${
                errors.description ? 'border-red-500' : 'border-gray-300'
              } rounded-lg shadow-sm focus:ring-primary focus:border-primary sm:text-sm`}
              id="product-description"
              name="description"
              rows={3}
              placeholder="Describe your product..."
              value={formData.description}
              onChange={handleChange}
            />
            {errors.description && <p className="mt-1 text-sm text-red-500">{errors.description}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700" htmlFor="product-price">
              Price <span className="text-red-500">*</span>
            </label>
            <div className="mt-1 relative rounded-lg shadow-sm">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <span className="text-gray-500 sm:text-sm">$</span>
              </div>
              <input
                className={`block w-full bg-gray-50 border ${
                  errors.price ? 'border-red-500' : 'border-gray-300'
                } rounded-lg pl-7 pr-12 focus:ring-primary focus:border-primary sm:text-sm`}
                id="product-price"
                name="price"
                type="text"
                placeholder="24.99"
                value={formData.price}
                onChange={handleChange}
              />
            </div>
            {errors.price && <p className="mt-1 text-sm text-red-500">{errors.price}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Product Images</label>
            <div className="mt-2 grid grid-cols-3 gap-4">
              <div className="flex flex-col items-center">
                <div className="w-full h-24 bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden">
                  <img
                    alt="Product preview"
                    className="h-full w-full object-cover rounded-lg"
                    src={formData.image}
                  />
                </div>
                <button type="button" className="mt-2 text-sm text-primary hover:underline">Change</button>
              </div>

              <div className="flex flex-col items-center">
                <div className="w-full h-24 bg-gray-100 rounded-lg flex items-center justify-center cursor-pointer border-2 border-dashed border-gray-300 hover:border-primary transition-colors">
                  <svg className="h-6 w-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 4v16m8-8H4" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
                  </svg>
                </div>
                <button type="button" className="mt-2 text-sm text-primary hover:underline">Upload</button>
              </div>

              <div className="flex flex-col items-center">
                <div className="w-full h-24 bg-gray-100 rounded-lg flex items-center justify-center cursor-pointer border-2 border-dashed border-gray-300 hover:border-primary transition-colors">
                  <svg className="h-6 w-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 4v16m8-8H4" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
                  </svg>
                </div>
                <button type="button" className="mt-2 text-sm text-primary hover:underline">Upload</button>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700" htmlFor="alt-contact">
              Alternative Contact Number
            </label>
            <input
              className="mt-1 block w-full bg-gray-50 border-gray-300 rounded-lg shadow-sm focus:ring-primary focus:border-primary sm:text-sm"
              id="alt-contact"
              name="altContact"
              placeholder="e.g., +1234567890"
              type="tel"
              value={formData.altContact}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="p-6 bg-gray-50 border-t border-gray-200 flex justify-end gap-4 sticky bottom-0">
          <button
            onClick={onClose}
            type="button"
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            type="button"
            className="px-4 py-2 text-sm font-medium text-white bg-primary rounded-lg hover:bg-primary/90 transition-colors"
          >
            Add Product
          </button>
        </div>
      </div>
    </div>
  );
}

export default AddProductModal;