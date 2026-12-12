const artworkLocations = [
    { coordinates: [56.15267, 9.52583], name: "Osprey", icon: "osprey-marker.png" },
    { coordinates: [56.166535, 9.545098], name: "The Eagle Fountain", icon: "eagle-marker.png" },
    { coordinates: [56.16939769, 9.54342159], name: "Fighting Rooster", icon: "rooster-marker.png" },
    { coordinates: [56.16819, 9.54881], name: "I'd Rather Be a Chicken than a Cow-ard", icon: "chicken-marker.png" }
];

const map = L.map("map");

const darkOverlayPane = map.createPane("darkOverlay");
darkOverlayPane.style.zIndex = 250;

const DarkOverlayLayer = L.GridLayer.extend({
    createTile: function () {
        return L.DomUtil.create("div", "map-dark-overlay-tile");
    }
});

new DarkOverlayLayer({ pane: "darkOverlay" }).addTo(map);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);

const bounds = L.latLngBounds(artworkLocations.map(artwork => artwork.coordinates));

artworkLocations.forEach(artwork => {
    const icon = L.icon({
        iconUrl: `assets/pictures/${artwork.icon}`,
        iconSize: [48, 58],
        iconAnchor: [24, 58],
        popupAnchor: [0, -58]
    });

    L.marker(artwork.coordinates, { icon, alt: artwork.name })
        .addTo(map)
        .bindPopup(artwork.name);
});

map.fitBounds(bounds.pad(0.15));
