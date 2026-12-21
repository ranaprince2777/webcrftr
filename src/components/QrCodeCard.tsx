import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { SITE_INFO } from '../data/siteContent';

interface QrCodeCardProps {
  dark?: boolean;
}

export function QrCodeCard({ dark = false }: QrCodeCardProps) {
  const [dataUrl, setDataUrl] = useState<string>('');
  const [error, setError] = useState<boolean>(false);

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(SITE_INFO.websiteUrl, {
      margin: 1,
      width: 192,
      color: {
        dark: '#0E1116',
        light: '#FFFFFF',
      },
      errorCorrectionLevel: 'M',
    })
      .then((url) => {
        if (active) setDataUrl(url);
      })
      .catch(() => {
        if (active) setError(true);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <div
      className={`inline-flex items-center gap-4 rounded-xl border p-3.5 ${
        dark
          ? 'border-[#27303F] bg-[#161B24] text-white'
          : 'border-[#D8E0E8] bg-white text-[#0E1116]'
      }`}
    >
      <div className="flex h-[96px] w-[96px] shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white p-1">
        {error ? (
          <span className="text-center text-[11px] text-[#475261]">
            {SITE_INFO.websiteHost}
          </span>
        ) : dataUrl ? (
          <img
            src={dataUrl}
            alt={`QR code linking to ${SITE_INFO.websiteUrl}`}
            width={88}
            height={88}
            className="h-full w-full object-contain"
          />
        ) : (
          <span className="text-[11px] text-[#647082]">Loading…</span>
        )}
      </div>

      <div className="space-y-1 pr-1">
        <p
          className={`font-display text-sm font-semibold ${
            dark ? 'text-white' : 'text-[#0E1116]'
          }`}
        >
          Scan to visit
        </p>
        <p
          className={`font-mono text-xs ${
            dark ? 'text-[#B5C0CE]' : 'text-[#475261]'
          }`}
        >
          {SITE_INFO.websiteHost}
        </p>
        <a
          href={SITE_INFO.websiteUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-block pt-1 text-xs font-medium underline underline-offset-4 ${
            dark
              ? 'text-[#93C5FD] hover:text-white'
              : 'text-[#1B3B6F] hover:text-[#0E1116]'
          }`}
        >
          Open live URL
        </a>
      </div>
    </div>
  );
}
