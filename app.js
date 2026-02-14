
    // Initialisation de la carte
    var map = L.map('map').setView([36.8065, 10.1815], 13); // Coordonnées (Tunis ici)

    // Ajout de la couche de tuiles (OpenStreetMap)
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);

    // Ajout d'un marqueur sur la carte
    var marker = L.marker([36.8065, 10.1815]).addTo(map);
    marker.bindPopup("<b>Bus à proximité !</b><br>Ceci est un exemple.").openPopup();
