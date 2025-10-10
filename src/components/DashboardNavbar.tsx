import { useNavigate } from 'react-router-dom';
import Logo from './Logo';

interface DashboardNavbarProps {
  showActions?: boolean;
  variant?: 'default' | 'settings';
}

function DashboardNavbar({ showActions = false, variant = 'default' }: DashboardNavbarProps) {
  const navigate = useNavigate();

  return (
    <header className="flex items-center justify-between border-b border-border-light px-3 sm:px-6 md:px-10 py-3 md:py-4 bg-white">
      <div className="flex items-center gap-2 sm:gap-3 md:gap-4">
        <div className="w-6 h-6 sm:w-8 sm:h-8 text-primary cursor-pointer flex-shrink-0" onClick={() => navigate('/products')}>
          <Logo />
        </div>
        <h1 className="text-base sm:text-lg md:text-xl font-bold cursor-pointer" onClick={() => navigate('/products')}>StoreFront</h1>
      </div>

      {variant === 'settings' && (
        <nav className="hidden md:flex items-center gap-4 lg:gap-8">
          <button 
            onClick={() => navigate('/products')}
            className="text-xs lg:text-sm font-medium hover:text-primary cursor-pointer transition-colors"
          >
            Dashboard
          </button>
          <button className="text-xs lg:text-sm font-medium hover:text-primary cursor-pointer transition-colors">
            Orders
          </button>
          <button 
            onClick={() => navigate('/products')}
            className="text-xs lg:text-sm font-medium hover:text-primary cursor-pointer transition-colors"
          >
            Products
          </button>
          <button className="text-xs lg:text-sm font-medium hover:text-primary cursor-pointer transition-colors">
            Customers
          </button>
        </nav>
      )}

      <div className="flex items-center gap-2 sm:gap-3 md:gap-4">
        {showActions && (
          <>
            <button 
              onClick={() => navigate('/store')}
              className="hidden sm:block px-2 sm:px-3 md:px-4 py-1.5 md:py-2 bg-primary/20 text-primary font-semibold rounded-lg text-xs md:text-sm hover:bg-primary/30 transition-colors"
            >
              Preview
            </button>
            <button className="px-2 sm:px-3 md:px-4 py-1.5 md:py-2 bg-primary text-white font-semibold rounded-lg text-xs md:text-sm hover:bg-opacity-90 transition-colors">
              Publish
            </button>
          </>
        )}
        
        {variant === 'settings' && (
          <button className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-full bg-background-light hover:bg-primary/10 transition-colors">
            <svg fill="currentColor" height="16px" viewBox="0 0 256 256" width="16px" xmlns="http://www.w3.org/2000/svg" className="md:w-5 md:h-5">
              <path d="M140,180a12,12,0,1,1-12-12A12,12,0,0,1,140,180ZM128,72c-22.06,0-40,16.15-40,36v4a8,8,0,0,0,16,0v-4c0-11,10.77-20,24-20s24,9,24,20-10.77,20-24,20a8,8,0,0,0-8,8v8a8,8,0,0,0,16,0v-.72c18.24-3.35,32-17.9,32-35.28C168,88.15,150.06,72,128,72Zm104,56A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"></path>
            </svg>
          </button>
        )}
        
        <button 
          onClick={() => navigate('/settings')}
          className="w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10 rounded-full bg-gray-300 hover:bg-gray-400 cursor-pointer transition-colors flex-shrink-0"
        ></button>
      </div>
    </header>
  );
}

export default DashboardNavbar;