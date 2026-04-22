export type ContactItem = {
  phone: string;
  label: string;
};

export type SocialItem = {
  label: string;
  href: string;
};

export const BRAND_NAME = 'M.G FASHION FABRIC';

export const CONTACTS: ContactItem[] = [
  { phone: '01009637536', label: 'الحاج جمعه' },
  { phone: '01112435365', label: 'محمد جمعه' },
  { phone: '01148148155', label: 'مصطفي جمعه' },
];

export const SOCIAL_LINKS: SocialItem[] = [
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/share/1BLY9bS9Ri/?mibextid=wwXIfr',
  },
  {
    label: 'WhatsApp Channel',
    href: 'https://whatsapp.com/channel/0029Vb9xymMFCCoTUYTypa2Z',
  },
  {
    label: 'WhatsApp Group',
    href: 'https://chat.whatsapp.com/DmMgQAYn9GH01QGPdvTQNE?mode=gi_t',
  },
  {
    label: 'Telegram',
    href: 'https://t.me/MG_Fabrics',
  },
  {
    label: 'TikTok',
    href: 'https://www.tiktok.com/@m.g_fabric?_r=1&_t=ZS-95jfiKs8ImC',
  },
];

export const PRIMARY_WHATSAPP_LINK =
  'https://whatsapp.com/channel/0029Vb9xymMFCCoTUYTypa2Z';
