/* Sección hábitats: listado de tarjetas y ficha del hábitat elegido (en la misma página) */
$(function() {
  var habitats = [];

  $.ajax({
    url: "data/habitats.json",
    type: "GET",
    dataType: "json",
    success: function(datos) {
      habitats = datos;
      $("#lista-habitats").empty();
      // Listado de tarjetas
      $.each(habitats, function(i, h) {
        $("#lista-habitats").append(
          '<article class="noticia">' +
            '<div class="noticia-img"><i class="ti ti-photo" aria-hidden="true"></i><img onerror="this.remove()" src="' + h.foto + '" alt="' + h.nombre + '"></div>' +
            '<div class="noticia-cuerpo">' +
              '<h2 class="noticia-titulo">' + h.nombre + '</h2>' +
              '<button class="btn-ver btn-habitat" data-id="' + h.id + '">Ver hábitat</button>' +
            '</div></article>'
        );
      });
    },
    error: function() { console.error("Error al obtener los datos"); }
  });

  // Ficha de un hábitat
  $(document).on("click", ".btn-habitat", function() {
    var id = $(this).data("id");
    var h = null;
    $.each(habitats, function(i, x) { if (x.id == id) { h = x; } });
    if (h == null) { return; }
    $("#h-nombre").text(h.nombre);
    $("#h-foto").attr("src", h.foto);
    $("#h-descripcion").text(h.descripcion);
    $("#h-localizacion").text(h.localizacion);
    $("#h-clima").text(h.clima);
    cargarAnimales(function(datos) {
      $("#lista-animales-habitat").empty();
      $.each(datos, function(i, a) {
        if (h.animales.indexOf(a.id) != -1) { $("#lista-animales-habitat").append(tarjetaAnimal(a)); }
      });
    });
    $("#detalle-habitat").show()[0].scrollIntoView();
  });
  $("#cerrar-habitat").click(function() { $("#detalle-habitat").hide(); });
});
