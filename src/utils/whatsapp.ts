import { GALLERY_ITEMS, type GalleryCategory, type MediaAsset } from '../config/mediaConfig';
import { SITE_CONFIG } from '../config/siteConfig';

/**
 * Gera URL oficial do WhatsApp (wa.me) com mensagem contextualizada codificada.
 */
export function buildWhatsAppUrl(message: string, phoneRaw: string = SITE_CONFIG.contact.whatsappRaw): string {
  const digitsOnly = phoneRaw.replace(/\D/g, '');
  const encodedMessage = encodeURIComponent(message.trim());
  return `https://wa.me/${digitsOnly}?text=${encodedMessage}`;
}

/**
 * Gera URL de rota ("Como Chegar") no Google Maps para o endereço configurado.
 */
export function buildGoogleMapsDirectionsUrl(address: string = SITE_CONFIG.contact.fullAddress): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`;
}

/**
 * Gera URL do Google Maps Embed API (mode=place) usando a chave provisionada.
 */
export function buildGoogleMapsEmbedUrl(
  apiKey: string | undefined,
  address: string = SITE_CONFIG.contact.fullAddress
): string | null {
  if (!apiKey || !apiKey.trim()) {
    return null;
  }
  const params = new URLSearchParams({
    key: apiKey.trim(),
    q: address,
    language: 'pt-BR',
    region: 'BR',
  });
  return `https://www.google.com/maps/embed/v1/place?${params.toString()}`;
}

/**
 * Filtra os itens da galeria por categoria (ou retorna todos quando "Todas").
 */
export function filterGalleryItems(
  items: MediaAsset[] = GALLERY_ITEMS,
  category: 'Todas' | GalleryCategory = 'Todas'
): MediaAsset[] {
  if (category === 'Todas') {
    return items;
  }
  return items.filter((item) => item.category === category);
}

/**
 * Verifica se o link oficial do Instagram já foi configurado.
 */
export function isInstagramConfigured(url: string): boolean {
  const trimmed = url.trim();
  return trimmed.startsWith('https://') || trimmed.startsWith('http://');
}
