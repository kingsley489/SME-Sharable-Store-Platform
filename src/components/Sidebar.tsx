import { useNavigate, useLocation } from 'react-router-dom';
import Logo from './Logo';

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
}

function Sidebar({ isOpen, onToggle }: SidebarProps) {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onToggle}
        ></div>
      )}

      {/* Sidebar */}
      <aside className={`
        fixed lg:relative
        top-0 left-0 h-full
        w-64
        bg-white
        border-r border-gray-200
        transition-transform duration-300 ease-in-out
        z-50
        flex flex-col
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Header with Logo and Close Button */}
        <div className="p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Logo />
            <h1 className="text-xl font-bold text-gray-900 whitespace-nowrap">StoreFront</h1>
          </div>
          
          {/* Close button - only visible on mobile */}
          <button 
            onClick={onToggle}
            className="lg:hidden p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
            aria-label="Close sidebar"
          >
            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <nav className="flex-1 px-4 py-2 space-y-1">
          <button
            onClick={() => {
              navigate('/products');
              onToggle();
            }}
            className={`w-full flex items-center px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
              isActive('/products') 
                ? 'bg-primary/10 text-primary font-medium' 
                : 'text-gray-700 hover:bg-primary/10'
            }`}
          >
            Products
          </button>
          <button
            onClick={() => {
              navigate('/settings');
              onToggle();
            }}
            className={`w-full flex items-center px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
              isActive('/settings') 
                ? 'bg-primary/10 text-primary font-medium' 
                : 'text-gray-700 hover:bg-primary/10'
            }`}
          >
            Business Info
          </button>
          <button
            className="w-full flex items-center px-4 py-2 text-gray-700 hover:bg-primary/10 rounded-lg whitespace-nowrap transition-colors"
          >
            Orders
          </button>
          <button
            className="w-full flex items-center px-4 py-2 text-gray-700 hover:bg-primary/10 rounded-lg whitespace-nowrap transition-colors"
          >
            Customers
          </button>
        </nav>
        
        <div className="p-4 border-t border-gray-200">
          <button className="w-full text-left flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-primary/10 rounded-lg transition-colors">
            <svg fill="currentColor" height="20" viewBox="0 0 256 256" width="20" xmlns="http://www.w3.org/2000/svg">
              <path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm16-40a8,8,0,0,1-8,8,16,16,0,0,1-16-16V128a8,8,0,0,1,0-16,16,16,0,0,1,16,16v40A8,8,0,0,1,144,176ZM112,84a12,12,0,1,1,12,12A12,12,0,0,1,112,84Z"></path>
            </svg>
            <span className="whitespace-nowrap">Help Center</span>
          </button>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;