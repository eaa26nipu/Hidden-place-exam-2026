/* ====================================== */
/* ARTWORK INFORMATION                    */
/* ====================================== */

const artworkLocations = [

    {
        coordinates: [56.15267, 9.52583],
        name: "Fiskeørn - Osprey",
        icon: "osprey-marker.png",
        image: "osprey-picture.png",
        artist: "Hugo Liisberg",
        location: "Near Gjessøvej 40",
        story: "A sculpture depicting an osprey catching a pike, capturing the movement and power of nature.",
        link: "individual-artworks/osprey.html"
    },

    {
        coordinates: [56.166535, 9.545098],
        name: "Ørnespringvandet",
        icon: "eagle-marker.png",
        image: "eagle-picture.png",
        artist: "Hugo Liisberg",
        location: "Hostrupsgade 35B",
        story: "A bronze eagle fountain showcasing the artist's fascination with animals and their movements.",
        link: "individual-artworks/eagle.html"
    },

    {
        coordinates: [56.16939769, 9.54342159],
        name: "Kamphaner - Fighting Rooster",
        icon: "rooster-marker.png",
        image: "rooster-picture.png",
        artist: "Asger Jorn",
        location: "Søgade 22, east-facing wall",
        story: "A playful depiction of fighting roosters, combining humour and expressive visual storytelling.",
        link: "individual-artworks/rooster.html"
    },

    {
        coordinates: [56.16819, 9.54881],
        name: "I'd Rather Be a Chicken than a Cow-ard",
        icon: "chicken-marker.png",
        image: "chicken-picture.png",
        artist: "Ruddi Breinholdt",
        location: "Mejerigården near Nygade 8",
        story: "A colourful mural combining humour, wordplay and inspiration from the area's dairy history.",
        link: "individual-artworks/chicken.html"
    }

];


/* ====================================== */
/* CREATE MAP                             */
/* ====================================== */

const map = L.map("map");


/* ====================================== */
/* DARK MODE OVERLAY                      */
/* ====================================== */

const darkOverlayPane = map.createPane("darkOverlay");

darkOverlayPane.style.zIndex = 250;
darkOverlayPane.style.pointerEvents = "none";

const DarkOverlayLayer = L.GridLayer.extend({

    createTile: function () {

        return L.DomUtil.create(
            "div",
            "map-dark-overlay-tile"
        );

    }

});

new DarkOverlayLayer({
    pane: "darkOverlay"
}).addTo(map);


/* ====================================== */
/* OPENSTREETMAP                          */
/* ====================================== */

L.tileLayer(
    "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    {
        maxZoom: 19,

        attribution:
            '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }

).addTo(map);


/* ====================================== */
/* MAP BOUNDARIES                         */
/* ====================================== */

const bounds = L.latLngBounds(

    artworkLocations.map(artwork => artwork.coordinates)

);


/* ====================================== */
/* ARTWORK MARKERS AND POPUPS             */
/* ====================================== */

artworkLocations.forEach(artwork => {


    // Custom marker icon

    const icon = L.icon({

        iconUrl: `assets/pictures/${artwork.icon}`,

        iconSize: [48, 58],

        iconAnchor: [24, 58],

        popupAnchor: [0, -58]

    });


    // Popup HTML structure

    const popupContent = `

        <div class="artwork-popup">

            <h2 class="popup-title">
                ${artwork.name}
            </h2>

            <div class="popup-layout">

                <img
                    src="assets/pictures/${artwork.image}"
                    alt="${artwork.name}"
                    class="popup-image"
                >

                <div class="popup-information">

                    <ul class="popup-details">

                        <li>
                            <strong>Artist:</strong>
                            ${artwork.artist}
                        </li>

                        <li>
                            <strong>Location:</strong>
                            ${artwork.location}
                        </li>

                        <li>
                            <strong>Story:</strong>
                            ${artwork.story}
                        </li>

                    </ul>

                    <a href="${artwork.link}"
                       class="popup-button">

                        More Info
                        <span aria-hidden="true">→</span>

                    </a>

                </div>

            </div>

        </div>

    `;


    // Add marker and popup to map

    L.marker(artwork.coordinates, {

        icon: icon,

        alt: artwork.name

    })

    .addTo(map)

    .bindPopup(popupContent, {

        className: "custom-artwork-popup",

        maxWidth: 392,

        minWidth: 0,

        closeButton: true,

        autoPan: true,

        autoPanPadding: [20, 20]

    });

});


/* ====================================== */
/* INITIAL MAP POSITION                   */
/* ====================================== */

map.fitBounds(bounds.pad(0.15));