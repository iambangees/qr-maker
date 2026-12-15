/* QR Maker icon registry — custom SVG icons, zero emoji UI (UMD). */
(function(root,factory){if(typeof module!=="undefined"&&module.exports)module.exports=factory();else root.QrIcons=factory();})(typeof self!=="undefined"?self:this,function(){
"use strict";var F=' fill="currentColor" stroke="none"';
var ICONS={
qr:'<rect x="3.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.6"/><path d="M13.5 13.5h3v3h-3zM20.5 13.5v.01M17.5 17.5h3v3h-3zM13.5 20.5v.01" stroke-width="2.2"/><circle cx="7" cy="7" r="1.3"'+F+'/><circle cx="17" cy="7" r="1.3"'+F+'/><circle cx="7" cy="17" r="1.3"'+F+'/>',
scan:'<path d="M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16"/><path d="M4 12h16"/><path d="M8.5 8.5h2v2h-2zM13.5 13.5h2v2h-2z"/>',
link:'<path d="M10.5 13.5a4 4 0 0 0 5.7 0l3-3a4.24 4.24 0 1 0-6-6l-1.5 1.5"/><path d="M13.5 10.5a4 4 0 0 0-5.7 0l-3 3a4.24 4.24 0 1 0 6 6l1.5-1.5"/>',
text:'<path d="M5 6V4h14v2M12 4v16M9 20h6"/>',
download:'<path d="M12 3.5V15M7.5 10.5 12 15l4.5-4.5"/><path d="M4 17v2.5A1.5 1.5 0 0 0 5.5 21h13A1.5 1.5 0 0 0 20 19.5V17"/>',
copy:'<rect x="8.5" y="8.5" width="11" height="12" rx="2"/><path d="M15.5 8.5v-3A1.5 1.5 0 0 0 14 4H6A1.5 1.5 0 0 0 4.5 5.5v10A1.5 1.5 0 0 0 6 17h2.5"/>',
check:'<path d="m4.5 12.5 5 5L19.5 6.5"/>',
phone:'<path d="M6.6 3.8h3l1.2 4.2-2 1.6a12.5 12.5 0 0 0 5.6 5.6l1.6-2 4.2 1.2v3a2 2 0 0 1-2.1 2A16.5 16.5 0 0 1 4.6 5.9a2 2 0 0 1 2-2.1Z"/>',
message:'<path d="M4 5.5A1.5 1.5 0 0 1 5.5 4h13A1.5 1.5 0 0 1 20 5.5v10A1.5 1.5 0 0 1 18.5 17H9l-5 4Z"/><path d="M8 9h8M8 12.5h5"/>',
external:'<path d="M13.5 4.5h6v6M19.5 4.5 11 13"/><path d="M19 14v5.5A1.5 1.5 0 0 1 17.5 21h-13A1.5 1.5 0 0 1 3 19.5v-13A1.5 1.5 0 0 1 4.5 5H10"/>',
size:'<path d="M8 3.5H4.5A1 1 0 0 0 3.5 4.5V8M16 3.5h3.5a1 1 0 0 1 1 1V8M20.5 16v3.5a1 1 0 0 1-1 1H16M8 20.5H4.5a1 1 0 0 1-1-1V16"/><path d="m8.5 8.5-4-4M15.5 8.5l4-4M15.5 15.5l4 4M8.5 15.5l-4 4"/>',
shield:'<path d="M12 3 5 5.4v5.4c0 4.6 2.9 8.2 7 10.2 4.1-2 7-5.6 7-10.2V5.4Z"/><path d="m8.8 11.8 2.3 2.3 4.2-4.6"/>',
lock:'<rect x="5" y="10.5" width="14" height="10" rx="2.2"/><path d="M8.5 10.5V7.8a3.5 3.5 0 0 1 7 0v2.7"/><path d="M12 14.8v2"/>',
alert:'<path d="M12 3.5 2.8 20h18.4Z"/><path d="M12 9.5v5M12 17.4h.01" stroke-width="2.3"/>',
sparkles:'<path d="M11 3.5l1.7 5 5 1.7-5 1.7L11 17l-1.7-5.1-5-1.7 5-1.7Z"/><path d="M18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8Z"/>',
arrow:'<path d="M4 12h15M14 6l6 6-6 6"/>',
arrowUp:'<path d="M12 20V5M6 11l6-6 6 6"/>',
image:'<rect x="3" y="4.5" width="18" height="15" rx="2.4"/><circle cx="8.6" cy="9.6" r="1.7"/><path d="m4.5 17.5 4.8-4.8 3.4 3.4 2.5-2.5 4.3 3.9"/>',
vector:'<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8 7.5C13 9 11 15 15.8 16.4"/><path d="M18 3.5v5M15.5 6h5"/>',
globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.7 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3Z"/>',
whatsapp:'<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.884 9.884 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413"'+F+''
};
function icon(name,size){return '<svg class="ic" width="'+(size||20)+'" height="'+(size||20)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+(ICONS[name]||ICONS.qr)+'</svg>';}
function hydrate(scope){(scope||document).querySelectorAll('[data-icon]').forEach(function(el){el.innerHTML=icon(el.getAttribute('data-icon'),Number(el.getAttribute('data-icon-size'))||20);});}
return{ICONS:ICONS,icon:icon,hydrate:hydrate};
});
