/* sección mapa -> mapa mundial con marcadores circulares con foto */
$(function() {
  var map = L.map("map").setView([20, 0], 2);
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
  }).addTo(map);

  var marcadores = [];

  // Filtro por categoría: se muestran/ocultan marcadores
  filtros.push(function() {
    $.each(marcadores, function(i, x) {
      if (catActual == "Todas" || x.categoria == catActual) { x.marker.addTo(map); }
      else { map.removeLayer(x.marker); }
    });
  });

  cargarAnimales(function(datos) {
    $.each(datos, function(i, a) {
      // El borde de color se pone con CSS (.marcador-mamiferos, etc.)
      var icono = L.icon({
        iconUrl: a.foto,
        iconSize: [50, 50],
        iconAnchor: [25, 25],
        popupAnchor: [0, -25],
        className: "marcador marcador-" + claseCat(a.categoria)
      });
      var marker = L.marker([a.ubicacion.lat, a.ubicacion.lon], { icon: icono });
      marker.bindPopup(
        '<div class="popup-animal">' +
          '<img class="popup-foto" src="' + a.foto + '" alt="' + a.nombre + '">' +
          '<h3>' + a.nombre + '</h3>' +
          '<span class="badge-cat">' + a.categoria + '</span>' +
          '<p>' + a.frase + '</p>' +
          '<a class="btn-ver" href="animal.html?id=' + a.id + '">Ver animal</a>' +
        '</div>'
      );
      marcadores.push({ marker: marker, categoria: a.categoria });
    });
    alFiltrar();
  });
});
