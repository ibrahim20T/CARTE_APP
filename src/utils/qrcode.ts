import QRCode from 'qrcode';

export async function generateQrDataUrl(
  text: string,
  options?: {
    color?: { dark?: string; light?: string };
    margin?: number;
    width?: number;
  }
): Promise<string> {
  try {
    const dataUrl = await QRCode.toDataURL(text, {
      width: options?.width || 320,
      margin: options?.margin ?? 2,
      color: {
        dark: options?.color?.dark || '#003d9b',
        light: options?.color?.light || '#ffffff',
      },
      errorCorrectionLevel: 'M',
    });
    return dataUrl;
  } catch (err) {
    console.error('Error generating QR code:', err);
    return '';
  }
}
