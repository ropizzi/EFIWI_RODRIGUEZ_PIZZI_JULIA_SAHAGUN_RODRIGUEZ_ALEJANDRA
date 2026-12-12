/* sección conservación */
$(function() {

  $.ajax({
    url: "data/conservacion.json",
    type: "GET",
    dataType: "json",
    success: function(c) {
      $("#presentacion").text(c.presentacion);
      $("#lista-proyectos").empty();
      $.each(c.proyectos, function(i, p) {
        $("#lista-proyectos").append(
          '<article class="noticia"><div class="noticia-cuerpo">' +
            '<h3 class="noticia-titulo">' + p.titulo + '</h3><p>' + p.texto + '</p>' +
          '</div></article>'
        );
      });
    },
    error: function() { console.error("Error al obtener los datos"); }
  });

  cargarAnimales(function(datos) {
    $("#lista-conservacion").empty();
    $.each(datos, function(i, a) {
      if (a.estado_conservacion == "Preocupación menor") { return; } /* para no mostrar animales no amenazados */
      $("#lista-conservacion").append(
        '<article class="noticia">' +
          '<div class="noticia-img"><i class="ti ti-photo" aria-hidden="true"></i><img onerror="this.remove()" src="' + a.foto + '" alt="' + a.nombre + '"></div>' +
          '<div class="noticia-cuerpo">' +
            '<span class="badge-estado estado-' + CLASES_ESTADO[a.estado_conservacion] + '">' + a.estado_conservacion + '</span>' +
            '<h2 class="noticia-titulo">' + a.nombre + '</h2>' +
            '<p><b>Amenazas:</b> ' + a.amenazas + '</p>' +
            '<p><b>Medidas de protección:</b> ' + a.medidas + '</p>' +
            '<a class="btn-ver" href="animal.html?id=' + a.id + '">Ver más</a>' +
          '</div></article>'
      );
    });
  });
});
