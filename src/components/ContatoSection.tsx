import React, { useEffect, useState } from 'react';
import {
  AdvancedMarker,
  APIProvider,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  APILoadingStatus,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { Car, MapPin, MessageCircle, Navigation } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import {
  buildGoogleMapsDirectionsUrl,
  buildGoogleMapsEmbedUrl,
  buildWhatsAppUrl,
} from '../utils/whatsapp';

interface LatLngLiteral {
  lat: number;
  lng: number;
}

const PlacesResolvedMap: React.FC<{
  apiKey: string;
  address: string;
  brandName: string;
  directionsUrl: string;
}> = ({ apiKey, address, brandName, directionsUrl }) => {
  const placesLib = useMapsLibrary('places');
  const loadingStatus = useApiLoadingStatus();
  const [location, setLocation] = useState<LatLngLiteral | null>(null);
  const [placeLabel, setPlaceLabel] = useState<string>(brandName);
  const [placeAddress, setPlaceAddress] = useState<string>(address);
  const [useEmbedFallback, setUseEmbedFallback] = useState<boolean>(false);
  const [infoOpen, setInfoOpen] = useState<boolean>(true);
  const [markerRef, markerEl] = useAdvancedMarkerRef();

  useEffect(() => {
    if (
      loadingStatus === APILoadingStatus.FAILED ||
      loadingStatus === APILoadingStatus.AUTH_FAILURE
    ) {
      setUseEmbedFallback(true);
    }
  }, [loadingStatus]);

  useEffect(() => {
    if (!placesLib || useEmbedFallback) return;

    let cancelled = false;

    const lookupPlace = async () => {
      try {
        const { places } = await placesLib.Place.searchByText({
          textQuery: `${brandName}, ${address}`,
          fields: ['location', 'displayName', 'formattedAddress'],
          language: 'pt-BR',
          region: 'BR',
        });

        if (cancelled) return;

        const first = places?.[0];
        if (first?.location) {
          setLocation({
            lat: first.location.lat(),
            lng: first.location.lng(),
          });
          if (first.displayName) setPlaceLabel(first.displayName);
          if (first.formattedAddress) setPlaceAddress(first.formattedAddress);
        } else {
          setUseEmbedFallback(true);
        }
      } catch (err) {
        if (cancelled) return;
        const msg = err instanceof Error ? err.message : String(err);
        if (
          msg.includes('RESOURCE_EXHAUSTED') ||
          msg.includes('OVER_QUERY_LIMIT') ||
          msg.includes('Quota')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setUseEmbedFallback(true);
      }
    };

    lookupPlace();
    return () => {
      cancelled = true;
    };
  }, [placesLib, brandName, address, useEmbedFallback]);

  const embedUrl = buildGoogleMapsEmbedUrl(apiKey, address);

  if (useEmbedFallback && embedUrl) {
    return (
      <iframe
        title={`Mapa de localização do ${brandName}`}
        src={embedUrl}
        width="100%"
        height="100%"
        style={{ border: 0, minHeight: '380px' }}
        className="flex-1 w-full h-full"
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    );
  }

  if (!location) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center p-8 text-center min-h-[380px]">
        <MapPin className="h-9 w-9 text-[#1769FF] mb-3" aria-hidden="true" />
        <p className="text-sm text-[#C4CBD6]">Carregando mapa interativo de localização…</p>
      </div>
    );
  }

  return (
    <div className="w-full h-full min-h-[380px] lg:min-h-[460px]">
      <GoogleMap
        defaultCenter={location}
        defaultZoom={16}
        mapId="DEMO_MAP_ID"
        gestureHandling="cooperative"
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        style={{ width: '100%', height: '100%', minHeight: '380px' }}
      >
        <AdvancedMarker
          ref={markerRef}
          position={location}
          title={placeLabel}
          onClick={() => setInfoOpen((prev) => !prev)}
        >
          <Pin background="#1769FF" borderColor="#FFFFFF" glyphColor="#FFFFFF" />
        </AdvancedMarker>

        {infoOpen && markerEl && (
          <InfoWindow anchor={markerEl} onCloseClick={() => setInfoOpen(false)}>
            <div className="p-1 text-[#101214] max-w-[220px]">
              <div className="font-bold text-sm">{placeLabel}</div>
              <div className="text-xs text-slate-600 mt-0.5">{placeAddress}</div>
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-1.5 text-xs font-semibold text-[#1769FF] hover:underline"
              >
                Abrir rota no Google Maps
              </a>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>
    </div>
  );
};

export const ContatoSection: React.FC = () => {
  const { contact, brand } = SITE_CONFIG;
  const directionsUrl = buildGoogleMapsDirectionsUrl(contact.fullAddress);
  const whatsappUrl = buildWhatsAppUrl(SITE_CONFIG.whatsappMessages.general);
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  return (
    <section id="contato" className="py-20 lg:py-24 bg-[#14171C] border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Information & Actions */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-lg border border-white/10 bg-[#171A1E] p-6 sm:p-8">
            <div>
              <p className="text-sm font-medium text-[#1769FF] mb-2">
                Localização e Contato
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-white text-balance">
                SEU PRÓXIMO JOGO É AQUI.
              </h2>

              <div className="mt-8 space-y-5">
                <div className="flex items-start gap-3.5">
                  <MapPin className="h-5 w-5 text-[#1769FF] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="text-base font-semibold text-white">
                      {brand.name}
                    </div>
                    <address className="mt-1 not-italic text-sm leading-relaxed text-[#C4CBD6]">
                      {contact.addressLine1}
                      <br />
                      {contact.neighborhood}
                      <br />
                      {contact.cityState}
                      <br />
                      CEP: {contact.cep}
                    </address>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-4 border-t border-white/10">
                  <MessageCircle className="h-5 w-5 text-[#1769FF] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="text-xs text-[#A3ABB8]">
                      WhatsApp para reservas e informações
                    </div>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 inline-block text-lg font-semibold text-white hover:text-[#1769FF] transition-colors tabular-nums"
                    >
                      {contact.whatsappDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 pt-4 border-t border-white/10 text-sm text-[#C4CBD6]">
                  <Car className="h-5 w-5 text-[#1769FF] shrink-0" aria-hidden="true" />
                  <span>Estacionamento nas proximidades</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row gap-3">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 min-h-[46px] items-center justify-center gap-2 rounded-md border border-white/20 bg-[#24282D] px-5 py-3 font-display text-base font-bold uppercase tracking-wide text-white transition-colors hover:border-[#1769FF] hover:bg-[#2C3138] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1769FF]"
              >
                <Navigation className="h-4 w-4 text-[#1769FF]" aria-hidden="true" />
                COMO CHEGAR
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 min-h-[46px] items-center justify-center gap-2 rounded-md bg-[#1769FF] px-5 py-3 font-display text-base font-bold uppercase tracking-wide text-white transition-colors hover:bg-[#2E7BFF] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                FALAR PELO WHATSAPP
              </a>
            </div>
          </div>

          {/* Right Interactive Google Map */}
          <div className="lg:col-span-7 overflow-hidden rounded-lg border border-white/10 bg-[#171A1E] min-h-[380px] lg:min-h-[460px] flex flex-col">
            {apiKey ? (
              <APIProvider
                apiKey={apiKey}
                language="pt-BR"
                region="BR"
                libraries={['places', 'marker']}
              >
                <PlacesResolvedMap
                  apiKey={apiKey}
                  address={contact.fullAddress}
                  brandName={brand.name}
                  directionsUrl={directionsUrl}
                />
              </APIProvider>
            ) : (
              <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
                <MapPin className="h-10 w-10 text-[#1769FF] mb-3" aria-hidden="true" />
                <h3 className="font-display text-2xl font-bold uppercase text-white">
                  {brand.name} — {contact.cityState}
                </h3>
                <p className="mt-2 max-w-md text-sm text-[#A3ABB8]">
                  {contact.fullAddress}
                </p>
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 rounded-md bg-[#1769FF] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#2E7BFF]"
                >
                  Abrir localização no Google Maps
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
