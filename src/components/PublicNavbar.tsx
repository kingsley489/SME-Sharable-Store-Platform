import { useNavigate } from 'react-router-dom';
import Logo from './Logo';

function PublicNavbar() {
  const navigate = useNavigate();

  return (
    <header className="border-b border-border-light">
      <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/')}>
          <Logo />
          <span className="text-xl font-bold">StoreFront</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          <a className="hover:text-primary transition-colors" href="#">Product</a>
          <a className="hover:text-primary transition-colors" href="#">Solutions</a>
          <a className="hover:text-primary transition-colors" href="#">Resources</a>
          <a className="hover:text-primary transition-colors" href="#">Pricing</a>
        </div>
        <button className="hidden md:block bg-primary/20 text-primary font-semibold px-5 py-2 rounded-lg hover:bg-primary/30 transition-colors">
          Log in
        </button>
        <button className="md:hidden">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M4 6h16M4 12h16m-7 6h7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
          </svg>
        </button>
      </nav>
    </header>
  );
}

export default PublicNavbar;