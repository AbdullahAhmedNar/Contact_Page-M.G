import { CONTACTS } from '../lib/constants';

const toWhatsAppLink = (phone: string) => `https://wa.me/2${phone}`;

export const ContactSection = () => {
  return (
    <section id="contact" className="space-y-4" aria-labelledby="contact-title">
      <h2
        id="contact-title"
        className="font-display text-xl tracking-[0.06em] text-cream-200 md:text-2xl"
      >
        Contact Team
      </h2>

      <div className="space-y-4">
        {CONTACTS.map((contact) => (
          <article key={contact.phone} className="contact-card">
            <div className="space-y-1">
              <p className="font-body text-xs uppercase tracking-[0.2em] text-olive-300">Direct line</p>
              <p className="font-display text-lg leading-tight text-olive-900">{contact.phone}</p>
              <p className="font-body text-sm text-olive-700">{contact.label}</p>
            </div>
            <div className="mt-4 flex flex-col gap-2">
              <a className="action-btn action-btn-primary" href={`tel:${contact.phone}`}>
                Call
              </a>
              <a
                className="action-btn action-btn-secondary"
                href={toWhatsAppLink(contact.phone)}
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
