import { useEffect, useState, type CSSProperties } from 'react';
import { CONTACTS, SOCIAL_LINKS } from '../lib/constants';

const toWhatsAppLink = (phone: string) => `https://wa.me/2${phone}`;

const Icon = {
  Phone: () => (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
      <path
        d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1.1-.3 1 .3 2.1.5 3.3.5.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.1.2 2.2.5 3.3.1.4 0 .8-.3 1.1l-2.1 2.4Z"
        fill="currentColor"
      />
    </svg>
  ),
  Globe: () => (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 0c2.5 2.7 3.8 6.1 3.8 10S14.5 19.3 12 22M12 2C9.5 4.7 8.2 8.1 8.2 12S9.5 19.3 12 22M3 12h18" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  ),
  Facebook: () => (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <path
        d="M13.5 21v-7h2.4l.4-3h-2.8V9.2c0-.9.3-1.6 1.6-1.6H16V5a11 11 0 0 0-1.8-.2c-2.7 0-4.2 1.6-4.2 4.5V11H7.5v3H10v7h3.5Z"
        fill="currentColor"
      />
    </svg>
  ),
  WhatsApp: () => (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <path
        d="M12 2a10 10 0 0 0-8.8 14.7L2 22l5.5-1.2A10 10 0 1 0 12 2Zm0 18.3c-1.4 0-2.7-.4-3.9-1.1l-.3-.2-2.3.5.5-2.2-.2-.3A8.3 8.3 0 1 1 12 20.3Zm4.5-6.2c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1-.2.2-.6.7-.8.9-.1.2-.3.2-.5.1-.2-.1-1-.4-1.9-1.2-.7-.6-1.1-1.3-1.3-1.5-.1-.2 0-.3.1-.4l.4-.4c.1-.1.1-.2.2-.3.1-.1.1-.2 0-.3s-.5-1.2-.7-1.6c-.2-.4-.4-.3-.5-.3h-.4c-.1 0-.4 0-.6.3-.2.2-.8.8-.8 2s.8 2.2.9 2.4c.1.1 1.6 2.4 3.8 3.4.5.2 1 .4 1.3.5.5.2 1 .1 1.4.1.4-.1 1.3-.5 1.5-1 .2-.5.2-.9.1-1 0-.1-.2-.2-.4-.2Z"
        fill="currentColor"
      />
    </svg>
  ),
  Telegram: () => (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <path
        d="M21 4 3.8 10.6c-1.2.5-1.2 1.2-.2 1.5l4.4 1.4 10.2-6.4c.5-.3 1-.1.6.2l-8.2 7.4-.3 4.5c.5 0 .7-.2 1-.4l2.4-2.3 4.9 3.6c.9.5 1.6.2 1.8-.8L23 5.5c.3-1.2-.5-1.7-2-.9Z"
        fill="currentColor"
      />
    </svg>
  ),
  TikTok: () => (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <path
        d="M16.8 3c.2 1.1.9 2.1 1.8 2.8.8.6 1.7 1 2.7 1v3a8 8 0 0 1-3.2-.7v6.1c0 3.4-2.8 6.2-6.2 6.2s-6.2-2.8-6.2-6.2S8.5 9 11.9 9c.3 0 .5 0 .8.1v3.1a3.1 3.1 0 1 0 2.1 2.9V3h2Z"
        fill="currentColor"
      />
    </svg>
  ),
  Send: () => (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <path d="m3 11 18-8-6 18-3-7-9-3Z" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  ),
  Group: () => (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <path d="M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm8 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM3 20a5 5 0 0 1 10 0M11 20a5 5 0 0 1 10 0" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  ),
  Forum: () => (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <path d="M3 4h18v11H7l-4 4V4Zm5 4h8M8 11h5" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  ),
  Arrow: () => (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  ),
};

const getSocialMeta = (label: string) => {
  if (label.includes('Facebook')) {
    return { title: 'صفحة فيسبوك', subtitle: 'المتجر الرسمي', icon: <Icon.Facebook /> };
  }
  if (label.includes('TikTok')) {
    return { title: 'صفحة تيك توك', subtitle: 'فيديوهات وعروض جديدة', icon: <Icon.TikTok /> };
  }
  if (label.includes('Telegram')) {
    return { title: 'قناة تيليجرام', subtitle: 'تحديثات وتنبيهات', icon: <Icon.Telegram /> };
  }
  if (label.includes('Group')) {
    return { title: 'جروب واتساب', subtitle: 'مجتمع وحجوزات مسبقة', icon: <Icon.WhatsApp /> };
  }
  return { title: 'قناة واتساب', subtitle: 'اكتشافات يومية', icon: <Icon.WhatsApp /> };
};

const CLOCK_PARTS = Array.from({ length: 12 }, (_, index) => index + 1);
const toClockIndexStyle = (part: number) => ({ ['--i' as string]: part }) as CSSProperties;

type ClockAngles = {
  hour: number;
  minute: number;
  second: number;
};

const getCairoClockAngles = (): ClockAngles => {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Africa/Cairo',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).formatToParts(new Date());

  const getPart = (type: 'hour' | 'minute' | 'second') =>
    Number(parts.find((part) => part.type === type)?.value ?? '0');

  const hour = getPart('hour');
  const minute = getPart('minute');
  const second = getPart('second');

  return {
    hour: ((hour % 12) + minute / 60 + second / 3600) * 30,
    minute: (minute + second / 60) * 6,
    second: second * 6,
  };
};

export const ContactPage = () => {
  const [clockAngles, setClockAngles] = useState<ClockAngles>(getCairoClockAngles);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setClockAngles(getCairoClockAngles());
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <div dir="rtl" className="min-h-screen bg-transparent text-[#e5e2e1]">
      <main className="relative overflow-hidden">
        <div className="fabric-texture pointer-events-none absolute inset-0 opacity-10" />
        <div className="hanging-clock-wrapper" aria-hidden="true">
          <div className="clock-hanger-top" />
          <div className="clock-hanger-chain" />
          <div className="clock-shell">
            <div className="clock-face">
              {CLOCK_PARTS.map((part) => (
                <div
                  key={`marker-${part}`}
                  className={`clock-marker ${part % 3 === 0 ? 'clock-marker-major' : ''}`}
                  style={toClockIndexStyle(part)}
                >
                  <div className="clock-marker-dot" />
                </div>
              ))}

              {CLOCK_PARTS.map((part) => (
                <div key={`number-${part}`} className="clock-number" style={toClockIndexStyle(part)}>
                  <span>{part}</span>
                </div>
              ))}

              <div className="clock-hand clock-hour-hand" style={{ transform: `translateX(-50%) rotate(${clockAngles.hour}deg)` }} />
              <div className="clock-hand clock-minute-hand" style={{ transform: `translateX(-50%) rotate(${clockAngles.minute}deg)` }} />
              <div className="clock-hand clock-second-hand" style={{ transform: `translateX(-50%) rotate(${clockAngles.second}deg)` }} />
              <div className="clock-center-pin" />
            </div>
          </div>
        </div>
        <div className="relative z-10 mx-auto flex w-full max-w-screen-xl flex-col gap-16 px-6 pt-10 pb-14 md:py-20">
          <section className="mx-auto max-w-2xl space-y-5 text-center">
            <h2 className="font-brand text-[clamp(1.7rem,8.6vw,4.6rem)] leading-[1.05] font-bold tracking-[0.03em] text-[#e9c176] whitespace-nowrap md:tracking-[0.08em]">
              M.G FASHION FABRIC
            </h2>
            <p className="font-ayah mx-auto w-fit text-[clamp(1.9rem,9.8vw,5rem)] leading-[1.15] text-[#f3e0c0] whitespace-nowrap md:text-8xl lg:translate-x-12">
              ﴿ وَقُولُوا لِلنَّاسِ حُسْنًا ﴾
            </p>
            <div className="mx-auto mt-8 h-px w-16 border-t border-dashed border-[#4e4639]" />
          </section>

          <section id="contact" className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
            {CONTACTS.map((contact) => (
              <article
                key={contact.phone}
                className="contact-circle-card group relative overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.3)] transition-all duration-500 hover:-translate-y-2"
              >
                <div className="fabric-texture pointer-events-none absolute inset-0 opacity-20" />
                <div className="absolute inset-0 rounded-full bg-[#e9c176]/6 blur-2xl transition-all duration-500 group-hover:bg-[#e9c176]/12" />
                <div className="relative z-10 flex h-full flex-col items-center justify-center gap-4 text-center">
                  <h3 className="font-owner text-2xl text-[#e5e2e1]">{contact.label}</h3>
                  <p className="text-lg font-light text-[#d6c4a5]" dir="ltr">
                    {contact.phone}
                  </p>
                  <div className="circle-contact-actions">
                    <a
                      href={`tel:${contact.phone}`}
                      className="circle-icon-btn circle-call"
                      aria-label={`Call ${contact.label}`}
                    >
                      <Icon.Phone />
                    </a>
                    <a
                      href={toWhatsAppLink(contact.phone)}
                      target="_blank"
                      rel="noreferrer"
                      className="circle-icon-btn circle-whatsapp"
                      aria-label={`WhatsApp ${contact.label}`}
                    >
                      <Icon.WhatsApp />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </section>

          <section id="social-links" className="mx-auto w-full max-w-4xl space-y-10">
            <div className="space-y-3 text-center">
              <h3 className="font-ayah text-[clamp(2rem,9vw,3.8rem)] text-[#e9c176]">روابط السوشيال ميديا</h3>
              <p className="font-ayah text-[clamp(1.25rem,5.2vw,2.4rem)] leading-relaxed text-[#d6c4a5]">
                تابع كل السوشيال ميديا عشان تعرف بالشغل الجديد
              </p>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {SOCIAL_LINKS.map((social, index) => {
                const meta = getSocialMeta(social.label);
                const wide = social.label.includes('WhatsApp');
                return (
                  <a
                    key={social.href}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className={`group relative flex items-center justify-between overflow-hidden rounded-lg border border-[#8c5a3c] p-6 shadow-[0_10px_30px_rgba(0,0,0,0.2)] transition-colors duration-400 hover:border-[#c08552] ${
                      wide ? 'md:col-span-2' : ''
                    } ${index % 2 === 0 ? 'bg-[#2a2a2a] hover:bg-[#353534]' : 'bg-[#1c1b1b] hover:bg-[#2a2a2a]'}`}
                  >
                    <div className="fabric-texture pointer-events-none absolute inset-0 opacity-20" />
                    <div className="relative z-10 flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full border border-dashed border-[#4e4639] bg-[#201f1f] text-[#e9c176]">
                        {meta.icon}
                      </div>
                      <div className="text-right">
                        <h4 className="font-owner text-lg text-[#e5e2e1]">{meta.title}</h4>
                        <span className="font-owner text-sm text-[#d6c4a5]">{meta.subtitle}</span>
                      </div>
                    </div>
                    <span className="relative z-10 text-[#9a8f80] group-hover:text-[#e9c176]">
                      <Icon.Arrow />
                    </span>
                  </a>
                );
              })}
            </div>
          </section>
        </div>
      </main>

      <a
        href="#social-links"
        className="fixed bottom-6 left-4 z-40 inline-flex items-center gap-2 rounded-full border border-[#8c5a3c] bg-[#201a17]/90 px-4 py-2 text-sm text-[#f3e0c0] shadow-[0_10px_24px_rgba(0,0,0,0.35)] backdrop-blur-sm transition-colors hover:bg-[#2b221d] md:hidden"
        aria-label="الانتقال إلى روابط السوشيال ميديا"
      >
        <Icon.Phone />
        <span className="font-owner leading-none">السوشيال</span>
      </a>

      <footer className="footer-verse w-full">
        <div className="mx-auto flex max-w-screen-xl flex-col items-center gap-5 px-6 py-10">
          <p className="text-center font-ayah text-[clamp(1.55rem,6.5vw,3rem)] leading-[1.4] text-[#e9c176]">
            ﴿ وَأَوْفُوا الْكَيْلَ وَالْمِيزَانَ بِالْقِسْطِ ﴾
          </p>
          <div dir="ltr" className="flex w-full flex-col items-center gap-3 text-center">
            <p className="font-body max-w-xl text-xs tracking-[0.12em] text-[#9a8f80] md:text-sm">
              Eng. Abdullah Ahmed Nar © 2026 All rights reserved.
            </p>
            <a
              href={toWhatsAppLink('01066209693')}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-dashed border-[#4e4639] bg-[#201f1f] text-[#e9c176] transition-colors hover:border-[#e9c176]/50 hover:bg-[#2a2826] hover:text-[#f3e0c0]"
              aria-label="فتح محادثة واتساب: 01066209693"
              title="01066209693"
            >
              <Icon.WhatsApp />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};
