import { BRAND_NAME } from '../lib/constants';

const NAV_ITEMS = ['Home', 'Packages', 'Tour', 'Contact Us', 'About Us'];

export const TopNav = () => {
  return (
    <header className="top-nav">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4">
        <p className="brand-mini">{BRAND_NAME}</p>
        <nav className="hidden items-center gap-5 md:flex">
          {NAV_ITEMS.map((item) => (
            <a key={item} href="#contact" className="nav-link">
              {item}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
};
