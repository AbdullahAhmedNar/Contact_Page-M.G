import { useEffect, useState } from 'react';
import { PRIMARY_WHATSAPP_LINK } from '../lib/constants';
import { generateQR } from '../lib/qr/generateQR';

export const QRSection = () => {
  const [qrImage, setQrImage] = useState<string>('');

  useEffect(() => {
    let mounted = true;

    const loadQR = async () => {
      try {
        const base64 = await generateQR(PRIMARY_WHATSAPP_LINK);
        if (mounted) {
          setQrImage(base64);
        }
      } catch (error) {
        console.error('Failed to generate QR:', error);
      }
    };

    loadQR();

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <section
      id="qr"
      className="fabric-layer rounded-[2.2rem] px-5 py-7 text-center shadow-fabric md:px-8"
      aria-labelledby="qr-title"
    >
      <h2 id="qr-title" className="font-display text-xl tracking-[0.06em] text-olive-900 md:text-2xl">
        Scan for WhatsApp Channel
      </h2>
      <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-olive-600">
        Use your camera to open our official channel instantly.
      </p>
      <div className="mt-6 flex justify-center">
        {qrImage ? (
          <img
            src={qrImage}
            alt="M.G Fabric Store WhatsApp channel QR code"
            className="h-auto w-[min(62vw,260px)] rounded-[1.6rem] border border-olive-200/70 bg-cream-100 p-2 shadow-soft"
            loading="lazy"
          />
        ) : (
          <div className="h-[210px] w-[210px] animate-pulse rounded-[1.6rem] bg-cream-200" aria-hidden="true" />
        )}
      </div>
    </section>
  );
};
