import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildGoogleMapsDirectionsUrl,
  buildGoogleMapsEmbedUrl,
  buildWhatsAppUrl,
  filterGalleryItems,
  isInstagramConfigured,
} from './whatsapp';
import { GALLERY_ITEMS } from '../config/mediaConfig';
import { SITE_CONFIG } from '../config/siteConfig';

test('buildWhatsAppUrl encodes message and targets Camisa 13 number', () => {
  const url = buildWhatsAppUrl('Olá! Quero reservar uma quadra.');
  assert.ok(url.startsWith('https://wa.me/5551996150013?text='));
  assert.ok(url.includes(encodeURIComponent('Olá! Quero reservar uma quadra.')));
});

test('buildGoogleMapsDirectionsUrl encodes destination address', () => {
  const url = buildGoogleMapsDirectionsUrl(SITE_CONFIG.contact.fullAddress);
  assert.ok(url.startsWith('https://www.google.com/maps/dir/?api=1&destination='));
  assert.ok(url.includes('Gravata%C3%AD'));
});

test('buildGoogleMapsEmbedUrl returns null when API key is missing and builds place URL when present', () => {
  assert.equal(buildGoogleMapsEmbedUrl(undefined), null);
  assert.equal(buildGoogleMapsEmbedUrl('   '), null);

  const embed = buildGoogleMapsEmbedUrl('test-key', SITE_CONFIG.contact.fullAddress);
  assert.ok(embed !== null);
  assert.ok(embed.startsWith('https://www.google.com/maps/embed/v1/place?'));
  assert.ok(embed.includes('key=test-key'));
  assert.ok(embed.includes('language=pt-BR'));
});

test('filterGalleryItems returns all items for Todas and filters by category accurately', () => {
  const all = filterGalleryItems(GALLERY_ITEMS, 'Todas');
  assert.equal(all.length, GALLERY_ITEMS.length);

  const volei = filterGalleryItems(GALLERY_ITEMS, 'Vôlei');
  assert.equal(volei.length, 1);
  assert.equal(volei[0].category, 'Vôlei');

  const futebol = filterGalleryItems(GALLERY_ITEMS, 'Futebol');
  assert.equal(futebol.length, 2);
  assert.ok(futebol.every((item) => item.category === 'Futebol'));
});

test('isInstagramConfigured validates official URL configuration', () => {
  assert.equal(isInstagramConfigured(''), false);
  assert.equal(isInstagramConfigured('   '), false);
  assert.equal(isInstagramConfigured('https://www.instagram.com/camisa13/'), true);
});
