import { useEffect, useRef } from 'react';
import L from 'leaflet';
import { MapContainer, TileLayer, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

// Fix Leaflet default icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png'
});

// Enhanced custom icons
const createIcon = (color, size = 18, label = '') => {
  return L.divIcon({
    className: 'custom-marker',
    html: `<div style="
      width: ${size}px;
      height: ${size}px;
      background-color: ${color};
      border: 3px solid white;
      border-radius: 50%;
      box-shadow: 0 3px 8px rgba(0,0,0,0.4);
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-weight: bold;
      font-size: ${Math.max(10, size - 8)}px;
    ">${label}</div>`,
    iconSize: [size + 6, size + 6],
    iconAnchor: [(size + 6) / 2, (size + 6) / 2]
  });
};

const startIcon = createIcon('#4CAF50', 28, '🏁'); // Green with flag
const endIcon = createIcon('#F44336', 26, '🏁');   // Red with flag
const waypointIcon = createIcon('#2196F3', 20, '•'); // Blue with dot

// Weather icon mapping
const getWeatherIcon = (weatherMain) => {
  const weatherIcons = {
    'Clear': '☀️',
    'Clouds': '☁️',
    'Rain': '🌧️',
    'Snow': '❄️',
    'Thunderstorm': '⛈️',
    'Drizzle': '🌦️',
    'Mist': '🌫️',
    'Fog': '🌫️'
  };
  return weatherIcons[weatherMain] || '🌤️';
};

function RouteLayer({ trip }) {
  const map = useMap();
  const routeLayerRef = useRef([]);
  const markersRef = useRef([]);

  // Enhanced color palette for different routes
  const routeColors = [
    '#1976D2',
    '#FF6F00',
    '#4CAF50',
    '#E91E63',
    '#9C27B0',
    '#FF5722',
    '#607D8B',
    '#795548',
    '#FFC107',
    '#00BCD4'
  ];

  useEffect(() => {
    if (!trip?.routes?.length) return;

    // Clear previous layers
    if (routeLayerRef.current && Array.isArray(routeLayerRef.current)) {
      routeLayerRef.current.forEach(layer => map.removeLayer(layer));
    }
    routeLayerRef.current = [];
    markersRef.current.forEach(marker => map.removeLayer(marker));
    markersRef.current = [];


    // Track all positions for map bounds
    const allPositions = [];
    const routeLayers = [];
    const markers = [];

    trip.routes.forEach((route, routeIndex) => {

      // Priority: Use geometry.coordinates first (proper GeoJSON), then fallback to coordinates
      let routeCoordinates = null;

      if (route.geometry?.coordinates && Array.isArray(route.geometry.coordinates)) {
        routeCoordinates = route.geometry.coordinates;
      } else if (route.coordinates && Array.isArray(route.coordinates)) {
        routeCoordinates = route.coordinates;
      }

      if (routeCoordinates && routeCoordinates.length >= 2) {
        const routePositions = [];

        routeCoordinates.forEach((coord, index) => {
          let lat, lng;

          // Handle GeoJSON format [lng, lat] (most common from backend)
          if (Array.isArray(coord) && coord.length >= 2) {
            [lng, lat] = coord;
          }
          // Handle object formats
          else if (coord && typeof coord === 'object') {
            // Try different object formats
            lng = coord[0] || coord.lng || coord.longitude;
            lat = coord[1] || coord.lat || coord.latitude;
          }

          // Validate coordinates
          if (Number.isFinite(lat) && Number.isFinite(lng) &&
            lat >= -90 && lat <= 90 && lng >= -180 && lng <= 180) {
            const position = [lat, lng];
            routePositions.push(position);
            allPositions.push(position);
          } else {
            console.warn(`Invalid coordinate at index ${index}:`, coord);
          }
        });

        // Create route line
        if (routePositions.length >= 2) {
          const routeColor = routeColors[routeIndex % routeColors.length];

          // Simplified offset for multi-route display (no complex perpendicular calculation)
          const offsetDistance = 0.0001; // Small offset in degrees
          const offsetMultiplier = (routeIndex - Math.floor(trip.routes.length / 2)) * offsetDistance;

          const offsetPositions = routePositions.map(position => [
            position[0] + offsetMultiplier,
            position[1] + offsetMultiplier * 0.5 // Different offset for lat/lng
          ]);

          const routeLayer = L.polyline(offsetPositions, {
            color: routeColor,
            weight: 5,
            opacity: 0.8,
            lineJoin: 'round',
            lineCap: 'round'
          }).addTo(map);

          // Enhanced popup with weather information
          let popupContent = `
            <div style="font-family: Arial, sans-serif; min-width: 200px;">
              <h4 style="color: ${routeColor}; margin: 0 0 10px 0;">
                Day ${route.day || routeIndex + 1} Route
              </h4>
              <div style="margin-bottom: 8px;">
                <strong>📏 Distance:</strong> ${route.distance || 0} km
              </div>
              <div style="margin-bottom: 8px;">
                <strong>⏱️ Duration:</strong> ${route.duration || 0} min
              </div>
              <div style="margin-bottom: 8px;">
                <strong>📍 Points:</strong> ${routePositions.length}
              </div>
          `;

          // Add weather information if available
          if (route.weatherForecast && route.weatherForecast.length > 0) {
            const weather = route.weatherForecast[0];
            const weatherIcon = getWeatherIcon(weather.weather?.main);

            popupContent += `
              <div style="margin-top: 12px; padding-top: 8px; border-top: 1px solid #eee;">
                <h5 style="margin: 0 0 6px 0; color: #666;">🌤️ Weather Forecast</h5>
                <div style="margin-bottom: 4px;">
                  <strong>${weatherIcon} ${weather.weather?.main || 'Unknown'}</strong>
                </div>
                <div style="margin-bottom: 4px;">
                  🌡️ ${weather.minTemp || 0}°C - ${weather.maxTemp || 0}°C
                </div>
                <div style="margin-bottom: 4px;">
                  💨 Wind: ${weather.avgWindSpeed || 0} km/h
                </div>
                <div>
                  💧 Humidity: ${weather.avgHumidity || 0}%
                </div>
              </div>
            `;
          }

          popupContent += `</div>`;
          routeLayer.bindPopup(popupContent);

          routeLayers.push(routeLayer);
        }
      } else {
        console.error(`No valid coordinates found for route ${routeIndex + 1}`);
      }
    });

    routeLayerRef.current = routeLayers;

    // Fit map to show all routes
    if (allPositions.length >= 2) {
      const group = new L.featureGroup(routeLayers);
      map.fitBounds(group.getBounds(), { padding: [20, 20] });
    } else {
      console.error('No valid positions found in any routes');
    }

    // Enhanced marker system for multi-day trips
    const isMultiDay = trip.routes.length > 1;
    const isCircular = trip.routes.length > 0 &&
      trip.routes[0].startPoint &&
      trip.routes[trip.routes.length - 1].endPoint &&
      Math.abs(trip.routes[0].startPoint.lat - trip.routes[trip.routes.length - 1].endPoint.lat) < 0.001 &&
      Math.abs(trip.routes[0].startPoint.lng - trip.routes[trip.routes.length - 1].endPoint.lng) < 0.001;

    // Overall trip start marker
    const overallStart = trip.routes[0]?.startPoint;
    if (overallStart?.lat && overallStart?.lng) {
      const startMarker = L.marker([overallStart.lat, overallStart.lng], {
        icon: startIcon,
        zIndexOffset: 1000
      }).addTo(map);

      let startPopup = `<strong>🏁 TRIP START</strong><br/>${overallStart.name}`;
      if (isMultiDay) {
        startPopup += `<br/><em>Multi-day ${trip.tripType} (${trip.routes.length} days)</em>`;
      }
      startMarker.bindPopup(startPopup);
      markers.push(startMarker);
    }

    // Overall trip end marker (only if different from start)
    const lastRoute = trip.routes[trip.routes.length - 1];
    const overallEnd = lastRoute?.endPoint;
    if (overallEnd?.lat && overallEnd?.lng && !isCircular) {
      const endMarker = L.marker([overallEnd.lat, overallEnd.lng], {
        icon: endIcon,
        zIndexOffset: 1000
      }).addTo(map);

      endMarker.bindPopup(`<strong>🏁 TRIP END</strong><br/>${overallEnd.name}`);
      markers.push(endMarker);
    }

    // Day transition markers for multi-day trips
    if (isMultiDay) {
      trip.routes.forEach((route, routeIndex) => {
        // Day start markers (except for first day which is overall start)
        if (routeIndex > 0 && route.startPoint?.lat && route.startPoint?.lng) {
          const dayStartMarker = L.marker([route.startPoint.lat, route.startPoint.lng], {
            icon: createIcon('#FF9800', 24, routeIndex + 1),
            zIndexOffset: 900
          }).addTo(map);

          let dayStartPopup = `<strong>🌅 Day ${route.day || routeIndex + 1} Start</strong><br/>${route.startPoint.name}`;

          // Add weather for this day if available
          if (route.weatherForecast && route.weatherForecast.length > 0) {
            const weather = route.weatherForecast[0];
            const weatherIcon = getWeatherIcon(weather.weather?.main);
            dayStartPopup += `<br/>${weatherIcon} ${weather.minTemp}°C-${weather.maxTemp}°C`;
          }

          dayStartMarker.bindPopup(dayStartPopup);
          markers.push(dayStartMarker);
        }

        // Day end markers (except for last day if circular, or if it's overall end)
        if (routeIndex < trip.routes.length - 1 && route.endPoint?.lat && route.endPoint?.lng) {
          const dayEndMarker = L.marker([route.endPoint.lat, route.endPoint.lng], {
            icon: createIcon('#9C27B0', 22, '🏕️'),
            zIndexOffset: 850
          }).addTo(map);

          dayEndMarker.bindPopup(`<strong>🏕️ Day ${route.day || routeIndex + 1} End</strong><br/>${route.endPoint.name}<br/><em>Overnight stop</em>`);
          markers.push(dayEndMarker);
        }
      });
    }

    // Waypoint markers for all routes
    trip.routes.forEach((route, routeIndex) => {
      if (route.waypoints?.length > 0) {
        route.waypoints.forEach((waypoint, waypointIndex) => {
          if (waypoint.lat && waypoint.lng) {
            const waypointMarker = L.marker([waypoint.lat, waypoint.lng], {
              icon: waypointIcon,
              zIndexOffset: 800
            }).addTo(map);

            waypointMarker.bindPopup(`
              <strong>📍 Day ${route.day || routeIndex + 1} Waypoint</strong><br/>
              ${waypoint.name || `Waypoint ${waypointIndex + 1}`}
            `);
            markers.push(waypointMarker);
          }
        });
      }
    });

    markersRef.current = markers;

    return () => {
      if (routeLayerRef.current && Array.isArray(routeLayerRef.current)) {
        routeLayerRef.current.forEach(layer => map.removeLayer(layer));
      }
      markersRef.current.forEach(marker => map.removeLayer(marker));
    };
  }, [trip, map]);

  return null;
}

export default function MapComponent({ trip }) {
  const getCenter = () => {
    if (trip?.routes?.[0]?.startPoint) {
      const { lat, lng } = trip.routes[0].startPoint;
      if (lat && lng) return [lat, lng];
    }
    return [32.0853, 34.7818]; // Default to Haifa
  };

  const getTotalCoordinates = () => {
    if (!trip?.routes) return 0;
    return trip.routes.reduce((total, route) => {
      // Check both geometry.coordinates and coordinates
      const coords = route.geometry?.coordinates || route.coordinates || [];
      return total + coords.length;
    }, 0);
  };

  const getRouteInfo = () => {
    if (!trip?.routes) return { days: 0, type: 'unknown' };

    const days = trip.routes.length;
    const isCircular = days > 0 &&
      trip.routes[0].startPoint &&
      trip.routes[days - 1].endPoint &&
      Math.abs(trip.routes[0].startPoint.lat - trip.routes[days - 1].endPoint.lat) < 0.001 &&
      Math.abs(trip.routes[0].startPoint.lng - trip.routes[days - 1].endPoint.lng) < 0.001;

    return {
      days,
      type: isCircular ? 'circular' : 'linear',
      tripType: trip.tripType || 'unknown'
    };
  };

  if (!trip) {
    return (
      <div style={{
        height: '100%',
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#f5f5f5',
        borderRadius: '12px'
      }}>
        <p>No trip data to display</p>
      </div>
    );
  }

  const routeInfo = getRouteInfo();
  const totalCoords = getTotalCoordinates();

  return (
    <div style={{ position: 'relative', height: '100%', width: '100%' }}>
      <MapContainer
        center={getCenter()}
        zoom={13}
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; OpenStreetMap contributors'
        />
        <RouteLayer trip={trip} />
      </MapContainer>

      {/* Enhanced status indicator */}
      <div style={{
        position: 'absolute',
        bottom: '15px',
        right: '15px',
        backgroundColor: totalCoords > 0 ? '#4CAF50' : '#F44336',
        color: 'white',
        padding: '12px 18px',
        borderRadius: '25px',
        fontSize: '14px',
        fontWeight: 'bold',
        zIndex: 1000,
        boxShadow: '0 4px 12px rgba(0,0,0,0.3)'
      }}>
        {totalCoords > 0 ? (
          <>
            ✅ {routeInfo.days}-Day {routeInfo.type} {routeInfo.tripType}
          </>
        ) : (
          '❌ No Route Data'
        )}
      </div>

    </div>
  );
}

