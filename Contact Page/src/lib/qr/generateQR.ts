import QRCode from 'qrcode';

export const generateQR = async (text: string): Promise<string> => {
  if (!text?.trim()) {
    throw new Error('QR text is required.');
  }

  return QRCode.toDataURL(text, {
    errorCorrectionLevel: 'M',
    margin: 1,
    width: 320,
    color: {
      dark: '#4f6338',
      light: '#f5eee0',
    },
  });
};
