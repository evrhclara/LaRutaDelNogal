/**
 * products.js — CONFIGURACIÓN DE LA FUENTE DE DATOS
 * ----------------------------------------------------------------
 * Ya NO contiene productos. Los productos viven en Google Sheets
 * y llegan a la página a través de un Google Apps Script (JSON).
 *
 * Para cambiar el menú: edita la hoja de Google Sheets.
 * No hace falta tocar este archivo ni ningún HTML.
 *
 * Columnas de la hoja que lee el script:
 *   Alimento | Descripción | Precio | ID IMAGEN |
 *   Categoría | Destacado | Activo
 *
 *   - El ID del producto se genera a partir del nombre
 *     (ej. "Chile en nogada" -> "chile-en-nogada"). Una vez que alguien
 *     tenga un producto en su carrito, evita cambiarle el nombre.
 *   - Destacado    -> "Sí" para mostrarlo en "Lo que no te puedes perder".
 *   - Activo       -> "No" para marcarlo como "No disponible" (sigue visible).
 */

window.MENU_CONFIG = {
  // URL de la aplicación web de Apps Script (termina en /exec).
  // Es pública por diseño y solo permite LEER el menú.
  apiUrl:
    "https://script.google.com/macros/s/AKfycbwvdkA5uQzX3Ud9Bo4ICBsT_B8hrNmrpFT1da3kr9nBPeb_7_Va2p4X2j5xWQIyMN_PPw/exec",

  // Cada cuántos segundos la página revisa si hubo cambios en la hoja.
  // (El script guarda una caché de 60 s, así que menos de 30 no sirve de nada.)
  refreshSeconds: 60,
};

/**
 * Orden en que aparecen las categorías en la página.
 * Una categoría nueva escrita en la hoja que no esté aquí se agrega
 * sola al final, así que editar esta lista es opcional.
 */
window.MENU_CATEGORY_ORDER = ["Platos fuertes", "Postres", "Bebidas", "Frutos", "Extras"];