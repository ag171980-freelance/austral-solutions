// Se carga en el <head>, antes de pintar, para que no haya parpadeo.
// Claro por defecto. Se respeta lo que eligió la persona, y ?theme=dark lo fuerza.
document.documentElement.classList.add('js');
// Pantalla de carga, solo en el inicio (data-carga en <html>); la saca app.js
if ('carga' in document.documentElement.dataset) document.documentElement.classList.add('cargando');
(function () {
  var t = new URLSearchParams(location.search).get('theme');
  try { t = t || localStorage.getItem('austral-theme'); } catch (e) { /* sin preferencia */ }
  if (t === 'dark') document.documentElement.dataset.theme = 'dark';
})();
