import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../components/DashboardLayout';

function Settings() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    storeName: '',
    description: '',
    phoneNumber: '',
    storeStatus: 'published',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Settings saved successfully!');
  };

  return (
    <DashboardLayout variant="settings">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="max-w-2xl mx-auto">
          <div className="mb-8">
            <h2 className="text-3xl font-bold tracking-tight">Business Information</h2>
            <p className="mt-2 text-foreground-light/70">Update your store's details and settings.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid grid-cols-1 gap-y-6">
              {/* Store Name */}
              <div>
                <label className="block text-sm font-medium mb-2" htmlFor="store-name">
                  Store Name
                </label>
                <input
                  className="block w-full rounded-lg border-border-light bg-white focus:ring-primary focus:border-primary"
                  id="store-name"
                  name="storeName"
                  placeholder="Your Awesome Store"
                  type="text"
                  value={formData.storeName}
                  onChange={handleChange}
                />
              </div>

              {/* Business Logo */}
              <div>
                <label className="block text-sm font-medium mb-2" htmlFor="business-logo">
                  Business Logo
                </label>
                <div className="mt-1 flex items-center gap-4">
                  <span className="h-16 w-16 rounded-lg overflow-hidden bg-background-light">
                    <svg className="h-full w-full text-foreground-light/30" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 20.993V24H0v-2.997A14.977 14.977 0 0112.004 15c4.904 0 9.26 2.354 11.996 5.993zM16.002 8.999a4 4 0 11-8 0 4 4 0 018 0z"></path>
                    </svg>
                  </span>
                  <input className="sr-only" id="business-logo" name="business-logo" type="file" />
                  <label
                    className="cursor-pointer rounded-lg bg-primary/10 text-primary px-4 py-2 text-sm font-semibold hover:bg-primary/20 transition-colors"
                    htmlFor="business-logo"
                  >
                    Change
                  </label>
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium mb-2" htmlFor="description">
                  Brief Business Description
                </label>
                <textarea
                  className="block w-full rounded-lg border-border-light bg-white focus:ring-primary focus:border-primary"
                  id="description"
                  name="description"
                  placeholder="Tell us about your business..."
                  rows={4}
                  value={formData.description}
                  onChange={handleChange}
                ></textarea>
              </div>

              {/* Phone Number */}
              <div>
                <label className="block text-sm font-medium mb-2" htmlFor="phone-number">
                  Primary Contact Phone Number
                </label>
                <input
                  className="block w-full rounded-lg border-border-light bg-white focus:ring-primary focus:border-primary"
                  id="phone-number"
                  name="phoneNumber"
                  placeholder="+1 (555) 123-4567"
                  type="tel"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* Store Status */}
            <div className="border-t border-border-light pt-8">
              <h3 className="text-lg font-bold">Store Status</h3>
              <fieldset className="mt-4">
                <legend className="sr-only">Store status</legend>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <input
                      checked={formData.storeStatus === 'published'}
                      className="h-4 w-4 text-primary border-border-light focus:ring-primary"
                      id="published"
                      name="storeStatus"
                      type="radio"
                      value="published"
                      onChange={handleChange}
                    />
                    <label className="ml-3 block text-sm font-medium" htmlFor="published">
                      Published
                    </label>
                  </div>
                  <div className="flex items-center">
                    <input
                      checked={formData.storeStatus === 'unpublished'}
                      className="h-4 w-4 text-primary border-border-light focus:ring-primary"
                      id="unpublished"
                      name="storeStatus"
                      type="radio"
                      value="unpublished"
                      onChange={handleChange}
                    />
                    <label className="ml-3 block text-sm font-medium" htmlFor="unpublished">
                      Unpublished
                    </label>
                  </div>
                </div>
              </fieldset>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end pt-8">
              <button
                className="bg-background-light hover:bg-primary/10 text-foreground-light font-bold py-2 px-4 rounded-lg mr-4 transition-colors"
                type="button"
                onClick={() => navigate('/products')}
              >
                Cancel
              </button>
              <button
                className="bg-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-opacity-90 transition-colors"
                type="submit"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default Settings;