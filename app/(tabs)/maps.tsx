// app/(tabs)/maps.tsx
import { Platform, StyleSheet, Text, View } from 'react-native';
import { WebView } from 'react-native-webview';

// Importa o CSS do Leaflet (só tem efeito na web)
import 'leaflet/dist/leaflet.css';

// Dados de exemplo das áreas com tendência de queimadas
const fireZones = [
  { id: 1, lat: -15.7942, lng: -47.8822, name: 'Área 1 - Brasília' },
  { id: 2, lat: -10.9472, lng: -37.0731, name: 'Área 2 - Sergipe' },
  { id: 3, lat: -3.1190, lng: -60.0217, name: 'Área 3 - Manaus' },
];

export default function MapsScreen() {
  // 🗺️ Versão WEB → usa React-Leaflet
  if (Platform.OS === 'web') {
    const { MapContainer, TileLayer, Marker, Popup } = require('react-leaflet');

        // 🛠️ Corrige o bug do ícone padrão do Leaflet na web
    delete L.Icon.Default.prototype._getIconUrl;
    L.Icon.Default.mergeOptions({
      iconRetinaUrl:
        'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
      iconUrl:
        'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
      shadowUrl:
        'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
    });

    return (
      <View style={styles.container}>
        <MapContainer
          center={[-15.7942, -47.8822]}
          zoom={5}
          style={{ height: '100%', width: '100%' }}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          />
          {fireZones.map((zone) => (
            <Marker key={zone.id} position={[zone.lat, zone.lng]}>
              <Popup>{zone.name}</Popup>
            </Marker>
          ))}
        </MapContainer>
      </View>
    );
  }

  // 📱 Versão MOBILE → renderiza o mesmo mapa dentro de uma WebView
  const leafletHTML = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <link
          rel="stylesheet"
          href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
        />
        <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
        <style>
          html, body, #map {
            height: 100%;
            margin: 0;
            padding: 0;
          }
        </style>
      </head>
      <body>
        <div id="map"></div>
        <script>
          const map = L.map('map').setView([-15.7942, -47.8822], 5);
          L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; OpenStreetMap contributors'
          }).addTo(map);

          const fireZones = ${JSON.stringify(fireZones)};
          fireZones.forEach(zone => {
            L.marker([zone.lat, zone.lng])
              .addTo(map)
              .bindPopup(zone.name);
          });
        </script>
      </body>
    </html>
  `;

  return (
    <View style={styles.container}>
      <WebView
        originWhitelist={['*']}
        source={{ html: leafletHTML }}
        startInLoadingState
        renderLoading={() => (
          <View style={styles.loading}>
            <Text>Carregando mapa...</Text>
          </View>
        )}
        style={styles.container}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject, // ocupa toda a tela
  },
  loading: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
});
