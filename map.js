// Datos de los puntos georreferenciados
const puntos = [
  {
    id: 7,
    name: "119",
    latitude: -35.659649,
    longitude: -63.730291,
    layer: 3,
    layer_name: "B. Ranqueles",
  },
  {
    id: 8,
    name: "118",
    latitude: -35.659395,
    longitude: -63.733782,
    layer: 3,
    layer_name: "B. Ranqueles",
  },
  {
    id: 9,
    name: "77F",
    latitude: -35.664316,
    longitude: -63.717602,
    layer: 3,
    layer_name: "B. Ranqueles",
  },
  {
    id: 10,
    name: "86",
    latitude: -35.659455,
    longitude: -63.739135,
    layer: 3,
    layer_name: "B. Ranqueles",
  },
  {
    id: 121,
    name: "85F",
    latitude: -35.655906,
    longitude: -63.744802,
    layer: 3,
    layer_name: "B. Ranqueles",
  },
  {
    id: 122,
    name: "87F",
    latitude: -35.660122,
    longitude: -63.736082,
    layer: 3,
    layer_name: "B. Ranqueles",
  },
  {
    id: 123,
    name: "75F",
    latitude: -35.674276,
    longitude: -63.738604,
    layer: 3,
    layer_name: "B. Ranqueles",
  },
  {
    id: 63,
    name: "71F",
    latitude: -35.651238,
    longitude: -63.778493,
    layer: 7,
    layer_name: "B. Rucci",
  },
  {
    id: 64,
    name: "70F",
    latitude: -35.66195,
    longitude: -63.778544,
    layer: 7,
    layer_name: "B. Rucci",
  },
  {
    id: 65,
    name: "68F",
    latitude: -35.658743,
    longitude: -63.773448,
    layer: 7,
    layer_name: "B. Rucci",
  },
  {
    id: 66,
    name: "69F",
    latitude: -35.655246,
    longitude: -63.777687,
    layer: 7,
    layer_name: "B. Rucci",
  },
  {
    id: 67,
    name: "72F",
    latitude: -35.65145,
    longitude: -63.771026,
    layer: 7,
    layer_name: "B. Rucci",
  },
  {
    id: 120,
    name: "122F",
    latitude: -35.65345,
    longitude: -63.777744,
    layer: 7,
    layer_name: "B. Rucci",
  },
  {
    id: 14,
    name: "107F",
    latitude: -35.644085,
    longitude: -63.756955,
    layer: 11,
    layer_name: "Don Bosco",
  },
  {
    id: 103,
    name: "80",
    latitude: -35.641823,
    longitude: -63.75775,
    layer: 11,
    layer_name: "Don Bosco",
  },
  {
    id: 13,
    name: "129",
    latitude: -35.639813,
    longitude: -63.757573,
    layer: 4,
    layer_name: "Federal",
  },
  {
    id: 15,
    name: "114",
    latitude: -35.633705,
    longitude: -63.783803,
    layer: 4,
    layer_name: "Federal",
  },
  {
    id: 16,
    name: "79F",
    latitude: -35.638438,
    longitude: -63.761763,
    layer: 4,
    layer_name: "Federal",
  },
  {
    id: 54,
    name: "144F",
    latitude: -35.627028,
    longitude: -63.78389,
    layer: 4,
    layer_name: "Federal",
  },
  {
    id: 55,
    name: "145F",
    latitude: -35.622501,
    longitude: -63.783992,
    layer: 4,
    layer_name: "Federal",
  },
  {
    id: 57,
    name: "147F",
    latitude: -35.599574,
    longitude: -63.784408,
    layer: 4,
    layer_name: "Federal",
  },
  {
    id: 58,
    name: "146F",
    latitude: -35.604466,
    longitude: -63.784333,
    layer: 4,
    layer_name: "Federal",
  },
  {
    id: 59,
    name: "153F",
    latitude: -35.606537,
    longitude: -63.784297,
    layer: 4,
    layer_name: "Federal",
  },
  {
    id: 60,
    name: "96F",
    latitude: -35.64265,
    longitude: -63.782582,
    layer: 4,
    layer_name: "Federal",
  },
  {
    id: 61,
    name: "97F",
    latitude: -35.63902,
    longitude: -63.777598,
    layer: 4,
    layer_name: "Federal",
  },
  {
    id: 62,
    name: "99",
    latitude: -35.641901,
    longitude: -63.767214,
    layer: 4,
    layer_name: "Federal",
  },
  {
    id: 111,
    name: "143",
    latitude: -35.641898,
    longitude: -63.762061,
    layer: 4,
    layer_name: "Federal",
  },
  {
    id: 131,
    name: "174F",
    latitude: -35.644505,
    longitude: -63.760143,
    layer: 4,
    layer_name: "Federal",
  },
  {
    id: 133,
    name: "158F",
    latitude: -35.644602,
    longitude: -63.752601,
    layer: 4,
    layer_name: "Federal",
  },
  {
    id: 134,
    name: "159F",
    latitude: -35.635709,
    longitude: -63.757741,
    layer: 4,
    layer_name: "Federal",
  },
  {
    id: 132,
    name: "157F",
    latitude: -35.641811,
    longitude: -63.75397,
    layer: 4,
    layer_name: "Federal",
  },
  {
    id: 135,
    name: "160F",
    latitude: -35.635646,
    longitude: -63.752095,
    layer: 4,
    layer_name: "Federal",
  },
  {
    id: 156,
    name: "177",
    latitude: -35.639813,
    longitude: -63.757573,
    layer: 4,
    layer_name: "Federal",
  },
  {
    id: 81,
    name: "IV",
    latitude: -35.677287,
    longitude: -63.773398,
    layer: 8,
    layer_name: "P. Industrial",
  },
  {
    id: 82,
    name: "III",
    latitude: -35.674379,
    longitude: -63.776929,
    layer: 8,
    layer_name: "P. Industrial",
  },
  {
    id: 83,
    name: "II",
    latitude: -35.677955,
    longitude: -63.782062,
    layer: 8,
    layer_name: "P. Industrial",
  },
  {
    id: 84,
    name: "I",
    latitude: -35.677838,
    longitude: -63.777887,
    layer: 8,
    layer_name: "P. Industrial",
  },
  {
    id: 1,
    name: "Apysu",
    latitude: -35.667946,
    longitude: -63.766782,
    layer: 1,
    layer_name: "Tanques Elevados",
  },
  {
    id: 20,
    name: "Industrial",
    latitude: -35.678217,
    longitude: -63.778849,
    layer: 1,
    layer_name: "Tanques Elevados",
  },
  {
    id: 137,
    name: "Zona Sur",
    latitude: -35.6820189,
    longitude: -63.732163,
    layer: 1,
    layer_name: "Tanques Elevados",
  },
  {
    id: 138,
    name: "B. Federal",
    latitude: -35.638853,
    longitude: -63.757674,
    layer: 1,
    layer_name: "Tanques Elevados",
  },
  {
    id: 139,
    name: "Ranqueles",
    latitude: -35.6591805,
    longitude: -63.7345074,
    layer: 1,
    layer_name: "Tanques Elevados",
  },
  {
    id: 140,
    name: "Rucci",
    latitude: -35.654857,
    longitude: -63.7793711,
    layer: 1,
    layer_name: "Tanques Elevados",
  },
  {
    id: 141,
    name: "Malvinas",
    latitude: -35.6722849,
    longitude: -63.7769987,
    layer: 1,
    layer_name: "Tanques Elevados",
  },
  {
    id: 142,
    name: "Don Bosco",
    latitude: -35.645195,
    longitude: -63.7632303,
    layer: 1,
    layer_name: "Tanques Elevados",
  },
  {
    id: 2,
    name: "73F",
    latitude: -35.714918,
    longitude: -63.746816,
    layer: 6,
    layer_name: "Acueducto",
  },
  {
    id: 3,
    name: "15",
    latitude: -35.75486,
    longitude: -63.703937,
    layer: 6,
    layer_name: "Acueducto",
  },
  {
    id: 4,
    name: "20",
    latitude: -35.731822,
    longitude: -63.717474,
    layer: 6,
    layer_name: "Acueducto",
  },
  {
    id: 5,
    name: "100F",
    latitude: -35.812497,
    longitude: -63.696107,
    layer: 6,
    layer_name: "Acueducto",
  },
  {
    id: 6,
    name: "54F",
    latitude: -35.814993,
    longitude: -63.683129,
    layer: 6,
    layer_name: "Acueducto",
  },
  {
    id: 21,
    name: "116",
    latitude: -35.805731,
    longitude: -63.666744,
    layer: 6,
    layer_name: "Acueducto",
  },
  {
    id: 22,
    name: "123",
    latitude: -35.80568,
    longitude: -63.688448,
    layer: 6,
    layer_name: "Acueducto",
  },
  {
    id: 23,
    name: "125",
    latitude: -35.814996,
    longitude: -63.664182,
    layer: 6,
    layer_name: "Acueducto",
  },
  {
    id: 24,
    name: "124",
    latitude: -35.815006,
    longitude: -63.674738,
    layer: 6,
    layer_name: "Acueducto",
  },
  {
    id: 25,
    name: "127",
    latitude: -35.769804,
    longitude: -63.690189,
    layer: 6,
    layer_name: "Acueducto",
  },
  {
    id: 26,
    name: "130",
    latitude: -35.687674,
    longitude: -63.755518,
    layer: 6,
    layer_name: "Acueducto",
  },
  {
    id: 27,
    name: "132",
    latitude: -35.778267,
    longitude: -63.690041,
    layer: 6,
    layer_name: "Acueducto",
  },
  {
    id: 28,
    name: "152F",
    latitude: -35.778246,
    longitude: -63.684323,
    layer: 6,
    layer_name: "Acueducto",
  },
  {
    id: 29,
    name: "62F",
    latitude: -35.805705,
    longitude: -63.674697,
    layer: 6,
    layer_name: "Acueducto",
  },
  {
    id: 30,
    name: "35F",
    latitude: -35.748211,
    longitude: -63.710736,
    layer: 6,
    layer_name: "Acueducto",
  },
  {
    id: 31,
    name: "36F",
    latitude: -35.797157,
    longitude: -63.688906,
    layer: 6,
    layer_name: "Acueducto",
  },
  {
    id: 32,
    name: "40F",
    latitude: -35.72794,
    longitude: -63.725558,
    layer: 6,
    layer_name: "Acueducto",
  },
  {
    id: 33,
    name: "7",
    latitude: -35.805766,
    longitude: -63.696151,
    layer: 6,
    layer_name: "Acueducto",
  },
  {
    id: 34,
    name: "115",
    latitude: -35.795296,
    longitude: -63.696053,
    layer: 6,
    layer_name: "Acueducto",
  },
  {
    id: 35,
    name: "126",
    latitude: -35.691948,
    longitude: -63.731607,
    layer: 6,
    layer_name: "Acueducto",
  },
  {
    id: 36,
    name: "131",
    latitude: -35.679043,
    longitude: -63.748776,
    layer: 6,
    layer_name: "Acueducto",
  },
  {
    id: 37,
    name: "133",
    latitude: -35.769715,
    longitude: -63.70665,
    layer: 6,
    layer_name: "Acueducto",
  },
  {
    id: 38,
    name: "82",
    latitude: -35.72435,
    longitude: -63.731161,
    layer: 6,
    layer_name: "Acueducto",
  },
  {
    id: 39,
    name: "90",
    latitude: -35.683085,
    longitude: -63.749499,
    layer: 6,
    layer_name: "Acueducto",
  },
  {
    id: 40,
    name: "91",
    latitude: -35.815052,
    longitude: -63.655849,
    layer: 6,
    layer_name: "Acueducto",
  },
  {
    id: 41,
    name: "92F",
    latitude: -35.71499,
    longitude: -63.740874,
    layer: 6,
    layer_name: "Acueducto",
  },
  {
    id: 42,
    name: "11F",
    latitude: -35.778151,
    longitude: -63.695745,
    layer: 6,
    layer_name: "Acueducto",
  },
  {
    id: 43,
    name: "1",
    latitude: -35.823568,
    longitude: -63.662578,
    layer: 6,
    layer_name: "Acueducto",
  },
  {
    id: 44,
    name: "32",
    latitude: -35.821302,
    longitude: -63.681854,
    layer: 6,
    layer_name: "Acueducto",
  },
  {
    id: 45,
    name: "37",
    latitude: -35.797141,
    longitude: -63.70298,
    layer: 6,
    layer_name: "Acueducto",
  },
  {
    id: 46,
    name: "41F",
    latitude: -35.724356,
    longitude: -63.712102,
    layer: 6,
    layer_name: "Acueducto",
  },
  {
    id: 47,
    name: "52",
    latitude: -35.815059,
    longitude: -63.650653,
    layer: 6,
    layer_name: "Acueducto",
  },
  {
    id: 48,
    name: "101",
    latitude: -35.679213,
    longitude: -63.740523,
    layer: 6,
    layer_name: "Acueducto",
  },
  {
    id: 50,
    name: "13",
    latitude: -35.763993,
    longitude: -63.69028,
    layer: 6,
    layer_name: "Acueducto",
  },
  {
    id: 51,
    name: "19",
    latitude: -35.745069,
    longitude: -63.72949,
    layer: 6,
    layer_name: "Acueducto",
  },
  {
    id: 69,
    name: "104F",
    latitude: -35.770966,
    longitude: -63.695842,
    layer: 6,
    layer_name: "Acueducto",
  },
  {
    id: 70,
    name: "105F",
    latitude: -35.78685,
    longitude: -63.695967,
    layer: 6,
    layer_name: "Acueducto",
  },
  {
    id: 71,
    name: "150F",
    latitude: -35.7876,
    longitude: -63.690628,
    layer: 6,
    layer_name: "Acueducto",
  },
  {
    id: 72,
    name: "151F",
    latitude: -35.787612,
    longitude: -63.686715,
    layer: 6,
    layer_name: "Acueducto",
  },
  {
    id: 74,
    name: "111F",
    latitude: -35.771502,
    longitude: -63.701478,
    layer: 6,
    layer_name: "Acueducto",
  },
  {
    id: 75,
    name: "88",
    latitude: -35.735863,
    longitude: -63.717519,
    layer: 6,
    layer_name: "Acueducto",
  },
  {
    id: 76,
    name: "106F",
    latitude: -35.676978,
    longitude: -63.731312,
    layer: 6,
    layer_name: "Acueducto",
  },
  {
    id: 77,
    name: "121F",
    latitude: -35.75628,
    longitude: -63.72661,
    layer: 6,
    layer_name: "Acueducto",
  },
  {
    id: 79,
    name: "103F",
    latitude: -35.746704,
    longitude: -63.732396,
    layer: 6,
    layer_name: "Acueducto",
  },
  {
    id: 80,
    name: "89F",
    latitude: -35.724249,
    longitude: -63.717775,
    layer: 6,
    layer_name: "Acueducto",
  },
  {
    id: 85,
    name: "83F",
    latitude: -35.704178,
    longitude: -63.750591,
    layer: 6,
    layer_name: "Acueducto",
  },
  {
    id: 86,
    name: "94F",
    latitude: -35.698224,
    longitude: -63.75278,
    layer: 6,
    layer_name: "Acueducto",
  },
  {
    id: 87,
    name: "108F",
    latitude: -35.724351,
    longitude: -63.737684,
    layer: 6,
    layer_name: "Acueducto",
  },
  {
    id: 88,
    name: "109F",
    latitude: -35.68645,
    longitude: -63.758255,
    layer: 6,
    layer_name: "Acueducto",
  },
  {
    id: 89,
    name: "59F",
    latitude: -35.694033,
    longitude: -63.740518,
    layer: 6,
    layer_name: "Acueducto",
  },
  {
    id: 90,
    name: "95F",
    latitude: -35.68443,
    longitude: -63.740302,
    layer: 6,
    layer_name: "Acueducto",
  },
  {
    id: 91,
    name: "138",
    latitude: -35.679099,
    longitude: -63.74343,
    layer: 6,
    layer_name: "Acueducto",
  },
  {
    id: 92,
    name: "140F",
    latitude: -35.67259,
    longitude: -63.731521,
    layer: 6,
    layer_name: "Acueducto",
  },
  {
    id: 93,
    name: "154F",
    latitude: -35.77412,
    longitude: -63.695879,
    layer: 6,
    layer_name: "Acueducto",
  },
  {
    id: 94,
    name: "110",
    latitude: -35.743818,
    longitude: -63.71785,
    layer: 6,
    layer_name: "Acueducto",
  },
  {
    id: 95,
    name: "33",
    latitude: -35.783088,
    longitude: -63.695844,
    layer: 6,
    layer_name: "Acueducto",
  },
  {
    id: 96,
    name: "42",
    latitude: -35.724356,
    longitude: -63.706102,
    layer: 6,
    layer_name: "Acueducto",
  },
  {
    id: 97,
    name: "4F",
    latitude: -35.814944,
    longitude: -63.692863,
    layer: 6,
    layer_name: "Acueducto",
  },
  {
    id: 99,
    name: "38",
    latitude: -35.769687,
    longitude: -63.698953,
    layer: 6,
    layer_name: "Acueducto",
  },
  {
    id: 109,
    name: "149",
    latitude: -35.805839,
    longitude: -63.68355,
    layer: 6,
    layer_name: "Acueducto",
  },
  {
    id: 116,
    name: "136",
    latitude: -35.778387,
    longitude: -63.700161,
    layer: 6,
    layer_name: "Acueducto",
  },
  {
    id: 117,
    name: "137F",
    latitude: -35.675719,
    longitude: -63.741454,
    layer: 6,
    layer_name: "Acueducto",
  },
  {
    id: 119,
    name: "102F",
    latitude: -35.750521,
    longitude: -63.690166,
    layer: 6,
    layer_name: "Acueducto",
  },
  {
    id: 73,
    name: "156F",
    latitude: -35.790709,
    longitude: -63.695974,
    layer: 6,
    layer_name: "Acueducto",
  },
  {
    id: 159,
    name: "175",
    latitude: -35.678931,
    longitude: -63.756733,
    layer: 6,
    layer_name: "Acueducto",
  },
  {
    id: 158,
    name: "176F",
    latitude: -35.679215,
    longitude: -63.735804,
    layer: 6,
    layer_name: "Acueducto",
  },
  {
    id: 160,
    name: "179F",
    latitude: -35.741444,
    longitude: -63.71323,
    layer: 6,
    layer_name: "Acueducto",
  },
  {
    id: 161,
    name: "180",
    latitude: -35.74138,
    longitude: -63.703469,
    layer: 6,
    layer_name: "Acueducto",
  },
  {
    id: 157,
    name: "178F",
    latitude: -35.778322,
    longitude: -63.671524,
    layer: 6,
    layer_name: "Acueducto",
  },
  {
    id: 164,
    name: "163F",
    latitude: -35.685484,
    longitude: -63.764154,
    layer: 6,
    layer_name: "Acueducto",
  },
];
// Variables globales
let map;
let markers = [];
let layers = {};

// Colores por capa
const layerColors = {
  1: "#FF6B6B",
  2: "#4ECDC4",
  3: "#45B7D1",
  4: "#96CEB4",
  5: "#FFEAA7",
  6: "#DDA0DD",
  7: "#98D8C8",
  8: "#F7DC6F",
};

// Inicializar el mapa
function initMap() {
  // Centrar en Argentina (provincia de Córdoba)
  map = L.map("map").setView([-35.714918, -63.746816], 10);

  // Capa de OpenStreetMap
  // Capa de CartoDB Voyager (más colorido)
  L.tileLayer(
    "https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png",
    {
      attribution:
        '&copy; <a href="https://carto.com/attributions">CARTO</a> | &copy; OpenStreetMap contributors',
      maxZoom: 18,
    },
  ).addTo(map);

  // Agregar los puntos
  renderPoints();

  // Actualizar estadísticas
  updateStats();

  // Crear leyenda
  // createLegend();
}

// Renderizar los puntos en el mapa
function renderPoints() {
  puntos.forEach((punto) => {
    // Color único para todos los puntos
    const color = "#1976D2"; // Azul fuerte

    // Icono tipo pin clásico SVG
    const markerIcon = L.divIcon({
      className: "custom-marker",
      html: `
        <svg width="20" height="25" viewBox="0 0 32 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="16" cy="13" rx="10" ry="10" fill="${color}" stroke="#fff" stroke-width="3"/>
          <path d="M16 39C16 39 28 25.5 28 16C28 7.71573 22.2843 2 16 2C9.71573 2 4 7.71573 4 16C4 25.5 16 39 16 39Z" fill="${color}" stroke="#333" stroke-width="2"/>
          <ellipse cx="16" cy="13" rx="4" ry="4" fill="#fff" fill-opacity="0.7"/>
        </svg>
      `,
      iconSize: [20, 25],
      iconAnchor: [10, 24],
      popupAnchor: [0, -22],
    });

    // Crear el marcador
    const marker = L.marker([punto.latitude, punto.longitude], {
      icon: markerIcon,
    }).addTo(map);

    // Agregar popup con información básica
    const popupContent = `
            <div style="min-width: 150px;">
                <strong>${punto.name}</strong><br>
                <small>Capa: ${punto.layer_name || "N/A"}</small>
            </div>
        `;
    marker.bindPopup(popupContent);

    // Evento click para mostrar panel de información
    marker.on("click", () => {
      //   showPointInfo(punto);
    });

    markers.push(marker);

    // Agrupar por capa
    if (!layers[punto.layer]) {
      layers[punto.layer] = [];
    }
    layers[punto.layer].push(punto);
  });

  // Ajustar vista para mostrar todos los puntos
  if (puntos.length > 0) {
    const group = L.featureGroup(markers);
    map.fitBounds(group.getBounds().pad(0.1));
  }
}

// Mostrar información del punto en el panel
function showPointInfo(punto) {
  const panel = document.getElementById("infoPanel");
  const title = document.getElementById("panelTitle");
  const content = document.getElementById("panelContent");

  title.textContent = `Punto: ${punto.name}`;

  content.innerHTML = `
        <div class="info-item">
            <div class="info-label">ID</div>
            <div class="info-value">${punto.id}</div>
        </div>
        <div class="info-item">
            <div class="info-label">Nombre</div>
            <div class="info-value">${punto.name}</div>
        </div>
        <div class="info-item">
            <div class="info-label">Coordenadas</div>
            <div class="info-value">${punto.latitude}, ${punto.longitude}</div>
        </div>
        <div class="info-item">
            <div class="info-label">Capa</div>
            <div class="info-value">${punto.layer_name || "N/A"} (${punto.layer})</div>
        </div>
        <div class="info-item">
            <div class="info-label">Estado</div>
            <div class="info-value" style="color: ${punto.estado?.color || "#333"}">
                ${punto.estado?.interpretation || "N/A"}
            </div>
        </div>
        <div class="info-item">
            <div class="info-label">Estado del Dispositivo</div>
            <div class="info-value" style="color: ${punto.state_switch?.state?.color || "#333"}">
                ${punto.state_switch?.state?.interpretation || "N/A"}
            </div>
        </div>
        <div class="info-item">
            <div class="info-label">Prioridad</div>
            <div class="info-value">${punto.prioridad}</div>
        </div>
        ${
          punto.calle
            ? `
        <div class="info-item">
            <div class="info-label">Calle</div>
            <div class="info-value">${punto.calle}</div>
        </div>
        `
            : ""
        }
        ${
          punto.barrio
            ? `
        <div class="info-item">
            <div class="info-label">Barrio</div>
            <div class="info-value">${punto.barrio}</div>
        </div>
        `
            : ""
        }
    `;

  panel.classList.add("active");
}

// Cerrar el panel de información
function closePanel() {
  document.getElementById("infoPanel").classList.remove("active");
}

// Actualizar estadísticas
function updateStats() {
  document.getElementById("totalPoints").textContent = puntos.length;
  document.getElementById("totalLayers").textContent =
    Object.keys(layers).length;
}

// Crear leyenda
function createLegend() {
  const legendContent = document.getElementById("legendContent");
  let html = "";

  // Leyenda por estado
  const states = [
    ...new Set(puntos.map((p) => p.estado?.interpretation).filter(Boolean)),
  ];
  states.forEach((state) => {
    const punto = puntos.find((p) => p.estado?.interpretation === state);
    html += `
            <div class="legend-item">
                <div class="legend-color" style="background-color: ${punto.estado?.color}"></div>
                <span>${state}</span>
            </div>
        `;
  });

  legendContent.innerHTML = html;
}

// Inicializar cuando el documento esté listo
document.addEventListener("DOMContentLoaded", initMap);
