import { Linking, Platform } from 'react-native';

const ALLOWED_PROTOCOLS = new Set(['https:', 'mailto:']);

/**
 * Validates URL protocol before opening external destinations and prevents
 * reverse-tabnabbing (`noopener,noreferrer`) on web.
 */
export async function openSafeExternalUrl(rawUrl: string): Promise<boolean> {
  try {
    const parsed = new URL(rawUrl);
    if (!ALLOWED_PROTOCOLS.has(parsed.protocol)) {
      return false;
    }

    if (Platform.OS === 'web' && typeof window !== 'undefined' && typeof document !== 'undefined') {
      if (parsed.protocol === 'https:') {
        const opened = window.open(parsed.toString(), '_blank', 'noopener,noreferrer');
        if (opened) {
          opened.opener = null;
          return true;
        }
      }

      const anchor = document.createElement('a');
      anchor.href = parsed.toString();
      if (parsed.protocol === 'https:') {
        anchor.target = '_blank';
      }
      anchor.rel = 'noopener noreferrer';
      anchor.style.display = 'none';
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
      return true;
    }

    const supported = await Linking.canOpenURL(parsed.toString());
    if (!supported) return false;
    await Linking.openURL(parsed.toString());
    return true;
  } catch {
    return false;
  }
}
