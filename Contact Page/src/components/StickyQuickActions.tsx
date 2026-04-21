import { CONTACTS, PRIMARY_WHATSAPP_LINK } from '../lib/constants';

export const StickyQuickActions = () => {
  const primaryPhone = CONTACTS[0]?.phone;

  return (
    <aside className="fixed right-0 bottom-0 left-0 z-30 border-t border-olive-400/35 bg-olive-800/92 px-4 py-3 backdrop-blur-md md:hidden">
      <div className="mx-auto flex max-w-xl gap-2">
        <a className="action-btn action-btn-primary" href={`tel:${primaryPhone}`}>
          Quick Call
        </a>
        <a
          className="action-btn action-btn-secondary"
          href={PRIMARY_WHATSAPP_LINK}
          target="_blank"
          rel="noreferrer"
        >
          WhatsApp
        </a>
      </div>
    </aside>
  );
};
