declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: ((...args: unknown[]) => void) & { callMethod?: unknown; queue?: unknown[] };
    _fbq?: unknown;
  }
}

export function initializeTracking(ga4MeasurementId?: string, metaPixelId?: string) {
  if (ga4MeasurementId && ga4MeasurementId.trim() !== '' && !document.getElementById('ga4-script')) {
    const script = document.createElement('script');
    script.id = 'ga4-script';
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga4MeasurementId.trim())}`;
    document.head.appendChild(script);

    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args);
    };
    window.gtag('js', new Date());
    window.gtag('config', ga4MeasurementId.trim());
  }

  if (metaPixelId && metaPixelId.trim() !== '' && !window.fbq) {
    const pixelId = metaPixelId.trim();
    const fbqFn = function (...args: unknown[]) {
      if (fbqFn.callMethod) {
        (fbqFn.callMethod as (...a: unknown[]) => void)(...args);
      } else {
        fbqFn.queue?.push(args);
      }
    } as NonNullable<Window['fbq']>;
    fbqFn.queue = [];
    window.fbq = fbqFn;
    window._fbq = fbqFn;

    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://connect.facebook.net/en_US/fbevents.js';
    document.head.appendChild(script);

    window.fbq('init', pixelId);
    window.fbq('track', 'PageView');
  }
}
