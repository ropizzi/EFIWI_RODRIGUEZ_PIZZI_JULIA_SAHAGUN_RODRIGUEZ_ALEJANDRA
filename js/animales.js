/* Sección inicio (solo destacados) y sección animales (catálogo completo) */
$(function() {
  filtros.push(function() {
    pintarAnimales("#lista-destacados", "#contador-destacados", true);
    pintarAnimales("#lista-animales", "#contador", false);
  });
  cargarAnimales(alFiltrar);
});
