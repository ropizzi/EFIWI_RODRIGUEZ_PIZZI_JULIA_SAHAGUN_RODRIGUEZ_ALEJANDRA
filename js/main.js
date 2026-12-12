/* Funciones comunes a todas las páginas */
var animales = [];        // aquí se guardan los animales del JSON
var catActual = "Todas";  // categoría seleccionada en los filtros
var filtros = [];         // cada sección añade aquí qué hacer al filtrar/buscar
var nombresHabitat = {};  // id de hábitat -> nombre (habitat1 -> Selvas tropicales)

function alFiltrar() { $.each(filtros, function(i, f) { f(); }); }
function nombreHabitat(id) { return nombresHabitat[id] || id; }

var CLASES_CAT = {"Mamíferos":"mamiferos","Reptiles":"reptiles","Aves":"aves","Anfibios":"anfibios"};
var CLASES_ESTADO = {"Peligro crítico":"critico","En peligro":"peligro","Vulnerable":"vulnerable","Casi amenazada":"casi","Preocupación menor":"menor"};

function claseCat(cat) { return CLASES_CAT[cat] || ""; }

// Lee el id de la URL: animal.html?id=animal1
function getId() { return location.search.split("=")[1]; }

// Carga el JSON de animales con AJAX (antes los nombres de los hábitats)
function cargarAnimales(callback) {
  $.ajax({
    url: "data/habitats.json",
    type: "GET",
    dataType: "json",
    success: function(habitats) {
      $.each(habitats, function(i, h) { nombresHabitat[h.id] = h.nombre; });
      $.ajax({
        url: "data/animales.json",
        type: "GET",
        dataType: "json",
        success: function(datos) { animales = datos; callback(datos); },
        error: function() { console.error("Error al obtener los datos"); }
      });
    },
    error: function() { console.error("Error al obtener los datos"); }
  });
}

// HTML de una tarjeta de animal
function tarjetaAnimal(a) {
  return '<article class="noticia cat-' + claseCat(a.categoria) + '">' +
    '<div class="noticia-img"><i class="ti ti-photo" aria-hidden="true"></i><img onerror="this.remove()" src="' + a.foto + '" alt="' + a.nombre + '"></div>' +
    '<div class="noticia-cuerpo">' +
      '<span class="badge-cat">' + a.categoria + '</span>' +
      '<h2 class="noticia-titulo">' + a.nombre + '</h2>' +
      '<p class="meta"><i class="ti ti-map-pin" aria-hidden="true"></i> ' + nombreHabitat(a.habitat) + '</p>' +
      '<a class="btn-ver" href="animal.html?id=' + a.id + '">Ver más</a>' +
    '</div></article>';
}

// Pinta las tarjetas en una lista aplicando filtro de categoría + buscador
function pintarAnimales(idLista, idContador, soloDestacados) {
  var texto = $("#buscador").length ? $("#buscador").val().toLowerCase() : "";
  var lista = $(idLista).empty();
  var n = 0;
  $.each(animales, function(i, a) {
    if (soloDestacados && !a.destacado) { return; }
    var okCat = (catActual == "Todas" || a.categoria == catActual);
    var okTexto = (a.nombre.toLowerCase().indexOf(texto) != -1);
    if (okCat && okTexto) { lista.append(tarjetaAnimal(a)); n++; }
  });
  $(idContador).text(n + " animales");
  if (n == 0) { lista.append("<p>No se encontraron resultados</p>"); }
}

// Menú de la página única: marca la sección que se está viendo
function marcarSeccion() {
  var pos = $(window).scrollTop() + 120;
  var actual = "inicio";
  $(".zona").each(function() { if ($(this).offset().top <= pos) { actual = this.id; } });
  if ($(window).scrollTop() + $(window).height() >= $(document).height() - 5) { actual = $(".zona").last().attr("id"); }
  $(".nav-seccion").removeClass("menu-active");
  $('.nav-seccion[href="#' + actual + '"]').addClass("menu-active");
}

// Eventos comunes: filtros por categoría y buscador
$(function() {
  $(document).on("click", ".filtro-cat", function() {
    catActual = $(this).data("cat");
    $(".filtro-cat").removeClass("menu-active");
    $('.filtro-cat[data-cat="' + catActual + '"]').addClass("menu-active");
    alFiltrar();
  });
  $("#buscador").on("keyup", function() { alFiltrar(); });

  // Página única: scroll del menú y entrada desde otra página (index.html#mapa)
  if ($(".zona").length) {
    $(window).on("scroll", marcarSeccion);
    marcarSeccion();
    $(".nav-seccion").on("click", function() { $("#navbar-1-toggle").prop("checked", false); });
    $(document).one("ajaxStop", function() {
      var zona = document.getElementById(location.hash.substring(1));
      if (zona) { zona.scrollIntoView(); }
      marcarSeccion();
    });
  }
});
