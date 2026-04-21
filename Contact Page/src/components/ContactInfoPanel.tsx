import { CONTACTS } from '../lib/constants';

const toWhatsAppLink = (phone: string) => `https://wa.me/2${phone}`;

const PersonIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5">
    <path
      fill="currentColor"
      d="M12 12a4.5 4.5 0 1 0-4.5-4.5A4.5 4.5 0 0 0 12 12Zm0 2.1c-3.03 0-9 1.52-9 4.56V21h18v-2.34c0-3.04-5.97-4.56-9-4.56Z"
    />
  </svg>
);

const CallIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5">
    <path
      fill="currentColor"
      d="M6.62 10.79a15.46 15.46 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24 11.4 11.4 0 0 0 3.57.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.23.2 2.43.57 3.57a1 1 0 0 1-.25 1.03l-2.2 2.19Z"
    />
  </svg>
);

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5">
    <path
      fill="currentColor"
      d="M12.04 2A9.94 9.94 0 0 0 3.5 16.9L2 22l5.24-1.44A10 10 0 1 0 12.04 2Zm0 18.2a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.11.86.83-3.04-.2-.31a8.2 8.2 0 1 1 6.96 3.82Zm4.49-6.1c-.25-.13-1.47-.73-1.7-.81-.23-.09-.4-.13-.58.12-.17.25-.67.82-.82.99-.15.17-.3.19-.55.06-.25-.13-1.08-.4-2.06-1.3a7.7 7.7 0 0 1-1.43-1.78c-.15-.26 0-.4.12-.53.12-.11.25-.29.38-.43.13-.15.17-.25.25-.42.08-.17.04-.32-.02-.45-.06-.13-.58-1.39-.79-1.91-.21-.5-.43-.43-.58-.44h-.5c-.17 0-.45.06-.69.32-.23.25-.89.87-.89 2.11s.92 2.44 1.05 2.61c.13.17 1.8 2.76 4.35 3.86.61.26 1.08.42 1.45.54.61.2 1.17.17 1.62.1.49-.07 1.47-.6 1.67-1.17.21-.57.21-1.06.15-1.17-.06-.1-.23-.16-.48-.28Z"
    />
  </svg>
);

export const ContactInfoPanel = () => {
  return (
    <section className="space-y-4" aria-labelledby="phones-title">
      <h2 id="phones-title" className="text-2xl font-semibold tracking-wide text-cream-200">
        ارقام التواصل المباشر
      </h2>
      <div className="grid gap-3 md:grid-cols-3">
        {CONTACTS.map((contact) => (
          <article key={contact.phone} className="card-client">
            <div className="user-picture">
              <PersonIcon />
            </div>
            <p className="name-client">
              {contact.label}
              <span>{contact.phone}</span>
            </p>
            <div className="social-media">
              <div className="social-actions-row">
                <a
                  href={`tel:${contact.phone}`}
                  className="icon-action-btn icon-call"
                  aria-label={`اتصال ${contact.label}`}
                >
                  <CallIcon />
                  <span className="tooltip-social">اتصال مباشر</span>
                </a>
                <a
                  href={toWhatsAppLink(contact.phone)}
                  target="_blank"
                  rel="noreferrer"
                  className="icon-action-btn icon-whatsapp"
                  aria-label={`واتساب ${contact.label}`}
                >
                  <WhatsAppIcon />
                  <span className="tooltip-social">واتساب مباشر</span>
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
      <p className="text-xs text-olive-100/85">اضغط على اتصال او واتساب وسيتم فتح التطبيق مباشرة.</p>
    </section>
  );
};
