<script lang="ts">
  import L from 'leaflet';
  import 'leaflet/dist/leaflet.css';

  const KAROLINSKA = { lat: 59.3525, lng: 18.0347 };
  const FRIDHEMSPLAN = { lat: 59.3325, lng: 18.0290 };

  let mapContainer: HTMLDivElement;
  let map: L.Map | undefined;

  $effect(() => {
    if (!mapContainer) return;

    map = L.map(mapContainer, {
      zoomControl: false,
      attributionControl: false,
    }).setView([KAROLINSKA.lat, KAROLINSKA.lng], 14);

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
    }).addTo(map);

    const hospitalIcon = L.divIcon({
      className: 'map-marker',
      html: '<div class="marker-pin hospital"><span>🏥</span></div>',
      iconSize: [36, 44],
      iconAnchor: [18, 44],
    });
    L.marker([KAROLINSKA.lat, KAROLINSKA.lng], { icon: hospitalIcon })
      .addTo(map)
      .bindPopup('<b>Karolinska</b><br>Barnonkologen avd 34');

    const homeIcon = L.divIcon({
      className: 'map-marker',
      html: '<div class="marker-pin home"><span>🏠</span></div>',
      iconSize: [36, 44],
      iconAnchor: [18, 44],
    });
    L.marker([FRIDHEMSPLAN.lat, FRIDHEMSPLAN.lng], { icon: homeIcon })
      .addTo(map)
      .bindPopup('<b>Fias lagenhet</b><br>Fridhemsplan');

    return () => {
      map?.remove();
      map = undefined;
    };
  });
</script>

<div class="maps-app">
  <div class="map-container" bind:this={mapContainer}></div>

  <div class="search-bar">
    <div class="search-icon">
      <svg viewBox="0 0 20 20" fill="currentColor"><circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" stroke-width="2"/><line x1="13" y1="13" x2="18" y2="18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
    </div>
    <span class="search-text">Sok har</span>
  </div>

  <div class="no-gps">
    <span class="gps-dot"></span>
    <span>GPS-signal saknas</span>
  </div>
</div>

<style>
  .maps-app {
    height: 100%;
    position: relative;
    overflow: hidden;
  }

  .map-container {
    width: 100%;
    height: 100%;
  }

  .search-bar {
    position: absolute;
    top: 10px;
    left: 12px;
    right: 12px;
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border-radius: 12px;
    padding: 12px 14px;
    display: flex;
    align-items: center;
    gap: 10px;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.12);
    z-index: 1000;
    pointer-events: none;
  }

  .search-icon {
    width: 18px;
    height: 18px;
    color: #8e8e93;
    flex-shrink: 0;
  }

  .search-icon svg {
    width: 100%;
    height: 100%;
  }

  .search-text {
    font-size: 16px;
    color: #8e8e93;
    font-family: var(--font-system);
  }

  .no-gps {
    position: absolute;
    bottom: 16px;
    left: 50%;
    transform: translateX(-50%);
    background: rgba(30, 30, 30, 0.85);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    color: #fff;
    padding: 8px 16px;
    border-radius: 20px;
    font-size: 13px;
    font-weight: 500;
    font-family: var(--font-system);
    display: flex;
    align-items: center;
    gap: 8px;
    z-index: 1000;
    pointer-events: none;
  }

  .gps-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #ff453a;
    animation: blink 1.5s ease-in-out infinite;
  }

  @keyframes blink {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.3; }
  }

  :global(.map-marker) {
    background: none !important;
    border: none !important;
  }

  :global(.marker-pin) {
    width: 36px;
    height: 36px;
    border-radius: 50% 50% 50% 0;
    transform: rotate(-45deg);
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
  }

  :global(.marker-pin span) {
    transform: rotate(45deg);
    font-size: 18px;
  }

  :global(.marker-pin.hospital) {
    background: linear-gradient(135deg, #ff3b30 0%, #d63031 100%);
  }

  :global(.marker-pin.home) {
    background: linear-gradient(135deg, #007aff 0%, #0056d6 100%);
  }

  :global(.leaflet-popup-content-wrapper) {
    border-radius: 10px !important;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15) !important;
    font-family: var(--font-system) !important;
  }

  :global(.leaflet-popup-content) {
    margin: 10px 14px !important;
    font-size: 14px !important;
    line-height: 1.4 !important;
  }
</style>
