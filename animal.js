/* animal.html?id=animalX -> ficha individual (si no hay id, se muestra animal1) */
$(function() {
  // El mapa se crea siempre, aunque aún no haya datos
  var map = L.map("map-animal").setView([20, 0], 2);
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
  }).addTo(map);

  var id = getId();
  cargarAnimales(function(datos) {
    var a = datos[0];
    $.each(datos, function(i, x) { if (x.id == id) { a = x; } });

    $("#f-categoria").text(a.categoria).addClass("cat-" + claseCat(a.categoria));
    $("#f-nombre").text(a.nombre);
    $("#f-cientifico").text(a.nombre_cientifico);
    $("#f-frase").text(a.frase);
    $("#f-foto").attr("src", a.foto);
    $("#f-habitat").text(nombreHabitat(a.habitat));
    $("#f-dieta").text(a.dieta);
    $("#f-vida").text(a.esperanza_vida);
    $("#f-peso").text(a.peso);
    $("#f-estado").text(a.estado_conservacion);

    $("#f-fisicas").text(a.descripcion.caracteristicas_fisicas);
    $("#f-comportamiento").text(a.descripcion.comportamiento);
    $("#f-particularidades").text(a.descripcion.particularidades);
    $("#f-especiales").text(a.descripcion.caracteristicas_especiales);

    // Marcador de su zona de distribución
    map.setView([a.ubicacion.lat, a.ubicacion.lon], 4);
    L.marker([a.ubicacion.lat, a.ubicacion.lon]).addTo(map).bindPopup(a.ubicacion.zona);
    $("#f-info-habitat").text(a.info_habitat);

    $("#f-galeria").empty();
    $.each(a.galeria, function(i, foto) {
      $("#f-galeria").append('<img src="' + foto + '" alt="' + a.nombre + '">');
    });

    $("#f-curiosidades").empty();
    $.each(a.curiosidades, function(i, c) {
      $("#f-curiosidades").append("<li>" + c + "</li>");
    });
  });
});
