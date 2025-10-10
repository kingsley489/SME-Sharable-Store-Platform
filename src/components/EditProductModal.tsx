import { useState } from 'react';

interface EditProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: {
    id: number;
    title: string;
    description: string;
    price: string;
    image: string;
  } | null;
}

function EditProductModal({ isOpen, onClose, product }: EditProductModalProps) {
  const [formData, setFormData] = useState({
    title: product?.title || '',
    description: product?.description || '',
    price: product?.price.replace('$', '') || '',
    altContact: ''
  });

  if (!isOpen || !product) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSave = () => {
    // Handle save logic here
// TODO: Integrate with backend API to update product
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="p-6 border-b border-gray-200 sticky top-0 bg-white z-10">
          <h3 className="text-xl font-semibold text-gray-900">Edit Product</h3>
        </div>

        {/* Form Content */}
        <div className="p-6 space-y-6">
          {/* Product Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700" htmlFor="product-title">
              Product Title
            </label>
            <input
              className="mt-1 block w-full bg-gray-50 border-gray-300 rounded-lg shadow-sm focus:ring-primary focus:border-primary sm:text-sm"
              id="product-title"
              name="title"
              type="text"
              value={formData.title}
              onChange={handleChange}
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700" htmlFor="product-description">
              Description
            </label>
            <textarea
              className="mt-1 block w-full bg-gray-50 border-gray-300 rounded-lg shadow-sm focus:ring-primary focus:border-primary sm:text-sm"
              id="product-description"
              name="description"
              rows={3}
              value={formData.description}
              onChange={handleChange}
            />
          </div>

          {/* Price */}
          <div>
            <label className="block text-sm font-medium text-gray-700" htmlFor="product-price">
              Price
            </label>
            <div className="mt-1 relative rounded-lg shadow-sm">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <span className="text-gray-500 sm:text-sm">$</span>
              </div>
              <input
                className="block w-full bg-gray-50 border-gray-300 rounded-lg pl-7 pr-12 focus:ring-primary focus:border-primary sm:text-sm"
                id="product-price"
                name="price"
                type="text"
                value={formData.price}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Product Images */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Product Images</label>
            <div className="mt-2 grid grid-cols-3 gap-4">
              {/* Existing Image */}
              <div className="flex flex-col items-center">
                <div className="w-full h-24 bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden">
                  <img
                    alt="Product Image 1"
                    className="h-full w-full object-cover rounded-lg"
                    src={product.image}
                  />
                </div>
                <button className="mt-2 text-sm text-primary hover:underline">Change</button>
              </div>

              {/* Upload Slot 1 */}
              <div className="flex flex-col items-center">
                <div className="w-full h-24 bg-gray-100 rounded-lg flex items-center justify-center cursor-pointer border-2 border-dashed border-gray-300">
                  <svg className="h-6 w-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 4v16m8-8H4" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
                  </svg>
                </div>
                <button className="mt-2 text-sm text-primary hover:underline">Upload</button>
              </div>

              {/* Upload Slot 2 */}
              <div className="flex flex-col items-center">
                <div className="w-full h-24 bg-gray-100 rounded-lg flex items-center justify-center cursor-pointer border-2 border-dashed border-gray-300">
                  <svg className="h-6 w-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 4v16m8-8H4" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
                  </svg>
                </div>
                <button className="mt-2 text-sm text-primary hover:underline">Upload</button>
              </div>
            </div>
          </div>

          {/* Alternative Contact */}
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

        {/* Footer */}
        <div className="p-6 bg-gray-50 border-t border-gray-200 flex justify-end gap-4 sticky bottom-0">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 text-sm font-medium text-white bg-primary rounded-lg hover:bg-primary/90"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}

export default EditProductModal;