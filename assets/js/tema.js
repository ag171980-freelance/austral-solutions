// Se carga en el <head>, antes de pintar, para que no haya parpadeo.
// Claro por defecto. Se respeta lo que eligió la persona, y ?theme=dark lo fuerza.
document.documentElement.classList.add('cargando'); // muestra la pantalla de carga; la saca app.js
(function () {
  var t = new URLSearchParams(location.search).get('theme');
  try { t = t || localStorage.getItem('austral-theme'); } catch (e) { /* sin preferencia */ }
  if (t === 'dark') document.documentElement.dataset.theme = 'dark';
})();
