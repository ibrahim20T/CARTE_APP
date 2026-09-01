import QRCode from 'qrcode';

export async function generateQrDataUrl(
  text: string,
  options?: {
    color?: { dark?: string; light?: string };
    margin?: number;
    width?: number;
    errorCorrectionLevel?: 'L' | 'M' | 'Q' | 'H';
  }
): Promise<string> {
  if (!text) return '';
  try {
    const dataUrl = await QRCode.toDataURL(text, {
      width: options?.width || 360,
      margin: options?.margin ?? 2,
      color: {
        dark: options?.color?.dark || '#000000',
        light: options?.color?.light || '#ffffff',
      },
      errorCorrectionLevel: options?.errorCorrectionLevel || 'M',
    });
    return dataUrl;
  } catch (err) {
    console.error('Error generating QR code for text:', text, err);
    return '';
  }
}

