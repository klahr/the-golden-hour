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

    // Hospital marker
    const hospitalIcon = L.divIcon({
      className: 'map-marker hospital-marker',
      html: '🏥',
      iconSize: [32, 32],
      iconAnchor: [16, 16],
    });
    L.marker([KAROLINSKA.lat, KAROLINSKA.lng], { icon: hospitalIcon })
      .addTo(map)
      .bindPopup('Karolinska Universitetssjukhuset<br><b>Barnonkologen avd 34</b>');

    // Home marker
    const homeIcon = L.divIcon({
      className: 'map-marker home-marker',
      html: '📍',
      iconSize: [32, 32],
      iconAnchor: [16, 32],
    });
    L.marker([FRIDHEMSPLAN.lat, FRIDHEMSPLAN.lng], { icon: homeIcon })
      .addTo(map)
      .bindPopup('Fias lägenhet<br>Fridhemsplan');

    return () => {
      map?.remove();
      map = undefined;
    };
  });
</script>

<div class="maps-app">
  <div class="header">
    <h1>Kartor</h1>
  </div>
  <div class="map-wrapper">
    <div class="map-container" bind:this={mapContainer}></div>
    <div class="no-gps">
      <span class="gps-icon">📡</span>
      <span>GPS-signal saknas</span>
    </div>
  </div>
</div>

<style>
  .maps-app {
    height: 100%;
    display: flex;
    flex-direction: column;
    background: var(--app-bg);
  }

  .header {
    padding: 8px 20px 10px;
    background: var(--app-bg);
    z-index: 10;
    flex-shrink: 0;
  }

  h1 {
    font-size: 34px;
    font-weight: 700;
    color: #000;
    margin: 0;
    letter-spacing: -0.5px;
  }

  .map-wrapper {
    flex: 1;
    position: relative;
    overflow: hidden;
  }

  .map-container {
    width: 100%;
    height: 100%;
  }

  .no-gps {
    position: absolute;
    top: 12px;
    left: 50%;
    transform: translateX(-50%);
    background: rgba(0, 0, 0, 0.75);
    color: #fff;
    padding: 6px 14px;
    border-radius: 20px;
    font-size: 13px;
    font-weight: 500;
    display: flex;
    align-items: center;
    gap: 6px;
    z-index: 1000;
    pointer-events: none;
    animation: pulse 2s ease-in-out infinite;
  }

  .gps-icon {
    font-size: 14px;
  }

  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.6; }
  }

  :global(.map-marker) {
    background: none !important;
    border: none !important;
    font-size: 24px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
</style>
