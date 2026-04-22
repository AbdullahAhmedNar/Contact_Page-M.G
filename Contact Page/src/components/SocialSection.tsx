import { SOCIAL_LINKS } from '../lib/constants';

const iconByLabel = (label: string) => {
  if (label.includes('Facebook')) return 'f';
  if (label.includes('TikTok')) return '♪';
  if (label.includes('Telegram')) return '✈';
  if (label.includes('WhatsApp')) return '🟢';
  return '↗';
};

export const SocialSection = () => {
  return (
    <section id="social" className="space-y-4" aria-labelledby="social-title">
      <h2 id="social-title" className="text-2xl font-semibold tracking-wide text-cream-200">
        روابط التواصل
      </h2>

      <div className="grid gap-3 md:grid-cols-2">
        {SOCIAL_LINKS.map((social) => (
          <a
            key={social.href}
            href={social.href}
            target="_blank"
            rel="noreferrer"
            className="social-link-card"
          >
            <span className="social-icon-badge" aria-hidden="true">
              {iconByLabel(social.label)}
            </span>
            <span className="font-body text-sm tracking-[0.02em] text-olive-900">{social.label}</span>
            <span className="font-body text-xs tracking-[0.08em] text-olive-600">اضغط للفتح</span>
          </a>
        ))}
      </div>
    </section>
  );
};
