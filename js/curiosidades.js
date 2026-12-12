/* sección curiosidades -> tarjetas, popup de foto y test */
$(function() {

  // Curiosidades
  $.ajax({
    url: "data/curiosidades.json",
    type: "GET",
    dataType: "json",
    success: function(datos) {
      $("#lista-curiosidades").empty();

      $.each(datos, function(i, c) {
        $("#lista-curiosidades").append(
          '<article class="noticia">' +
            '<div class="noticia-cuerpo">' +
              '<span class="badge-cat">' + c.tipo + '</span>' +
              '<h2 class="noticia-titulo">' + c.titulo + '</h2>' +
              '<p>' + c.texto + '</p>' +
              '<button class="btn-ver btn-foto" data-foto="' + c.foto + '" data-titulo="' + c.titulo + '">Ver foto</button>' +
            '</div></article>'
        );
      });
    },
    error: function() { console.error("Error al obtener los datos"); }
  });

  // Popup de foto
  $(document).on("click", ".btn-foto", function() {
    $("#modal-img").attr("src", $(this).data("foto"));
    $("#modal-titulo").text($(this).data("titulo"));
    $("#modal-foto").addClass("modal-open");
  });
  $("#cerrar-modal").click(function() { $("#modal-foto").removeClass("modal-open"); });

  // Reiniciar test: desmarca respuestas y quita colores, explicaciones y puntuación
  $("#btn-reiniciar").click(function() {
    $("#frm-test")[0].reset();
    $(".pregunta").removeClass("correcta incorrecta");
    $(".explicacion").hide();
    $("#resultado").text("");
  });

  // Test
  $.ajax({
    url: "data/test.json",
    type: "GET",
    dataType: "json",
    success: function(preguntas) {
      $("#preguntas").empty();
      $.each(preguntas, function(i, p) {
        var html = '<fieldset class="pregunta"><legend>' + p.pregunta + '</legend>';
        $.each(p.opciones, function(j, o) {
          html += '<label><input type="radio" name="p' + i + '" value="' + j + '"> ' + o + '</label>';
        });
        html += '<p class="explicacion" style="display:none"></p></fieldset>';
        $("#preguntas").append(html);
      });

      $("#frm-test").submit(function(event) {
        event.preventDefault();
        var puntos = 0;
        $.each(preguntas, function(i, p) {
          var marcada = $('input[name="p' + i + '"]:checked').val();
          var caja = $(".pregunta").eq(i);
          caja.removeClass("correcta incorrecta");
          if (marcada == p.correcta) { puntos++; caja.addClass("correcta"); }
          else { caja.addClass("incorrecta"); }
          caja.find(".explicacion").text("Respuesta correcta: " + p.opciones[p.correcta] + ". " + p.explicacion).show();
        });
        $("#resultado").text("Puntuación: " + puntos + " / " + preguntas.length);
      });
    },
    error: function() { console.error("Error al obtener los datos"); }
  });
});
