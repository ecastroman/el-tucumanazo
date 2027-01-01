(function(){
// solo actua en strom.ar/eltucumanazo: si la plataforma repite el bloque en la portada, no hace nada
if(!/^\/eltucumanazo\/?$/.test(location.pathname)||document.getElementById('tucu'))return;
function va(){var d=document.createElement('div');d.id='tucu';d.style.cssText='position:fixed;inset:0;z-index:2147483000;background:#f3f4f7';
var f=document.createElement('iframe');f.src='https://ecastroman.github.io/el-tucumanazo/'+location.hash;f.title='El Tucumanazo';f.allow='fullscreen; autoplay';f.style.cssText='display:block;width:100%;height:100%;border:0';
d.appendChild(f);document.body.appendChild(d);document.documentElement.style.overflow='hidden';f.focus()}
document.body?va():document.addEventListener('DOMContentLoaded',va)})();
