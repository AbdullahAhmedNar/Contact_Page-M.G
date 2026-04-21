import { SOCIAL_LINKS } from '../lib/constants';

const RECENT_TRIPS = ['Textile Fair', 'New Collection', 'Premium Linen', 'Luxury Cotton', 'Tailoring Expo', 'Fabric House'];

export const SiteFooter = () => {
  return (
    <footer className="footer-panel">
      <div className="grid gap-7 md:grid-cols-3">
        <section>
          <h3 className="footer-title">Travel</h3>
          <p className="footer-text">
            Premium fabric destination with direct support, quality collections, and fast contact channels for all customer needs.
          </p>
        </section>
        <section>
          <h3 className="footer-title">Contact Info</h3>
          <ul className="space-y-2">
            {SOCIAL_LINKS.slice(0, 3).map((link) => (
              <li key={link.href}>
                <a href={link.href} target="_blank" rel="noreferrer" className="footer-link">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h3 className="footer-title">Recent Trips</h3>
          <div className="grid grid-cols-3 gap-2">
            {RECENT_TRIPS.map((item) => (
              <div key={item} className="trip-item">
                {item}
              </div>
            ))}
          </div>
        </section>
      </div>
    </footer>
  );
};
