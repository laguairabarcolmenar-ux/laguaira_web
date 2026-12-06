// Platos y precios del flyer: los comparten flyer.js (opción A) y flyer-b.js (opción B con fotos).
const row = (n, p, d) => `<div class="i"><div class="r"><span class="n">${n}</span><i></i><span class="p">${p}</span></div>${d ? `<div class="d">${d}</div>` : ''}</div>`;
const sec = (e, t, body, note) => ({ e, t, body, note });
const carta = [
  sec('☕', 'Desayunos', row('Desayuno criollo con perico', '8,00€', 'Arepa con queso, perico y aguacate') + row('Desayuno criollo con caraotas', '10,00€', 'Arepa con queso, huevo y caraotas negras') + row('Cachitos de jamón', '3,50€') + row('Golfeados con queso de mano', '5,50€') + row('Café con leche', '1,80€') + row('Café solo', '1,70€')),
  sec('🧀', 'Tequeños', row('De queso', '6,00€') + row('De plátano con queso', '6,00€'), 'ración de 6'),
  sec('🥟', 'Empanadas', row('Queso, pollo, carne mechada, carne molida o cazón', '3,00€') + row('Combinada', '3,50€') + row('Operada (pabellón)', '4,00€')),
  sec('🌽', 'Cachapas', row('Cachapa', '9,00€', 'Con un contorno a elegir') + row('Cachapa con 2 contornos', '12,00€', 'Queso con mechada, con cochino frito o con pollo')),
  sec('🫓', 'Arepas', row('Reina Pepiada', '6,50€', 'Pollo desmechado con aguacate') + row('La Pelúa', '6,50€', 'Carne mechada con queso amarillo rallado') + row('Pabellón', '7,50€') + row('También de pollo, carne mechada, carne molida o cazón', '6,00€') + row('Combinadas', '6,50€')),
  sec('🍔', 'Hamburguesas', row('Normal', '8,00€', 'Carne, lechuga, tomate, cebolla, queso, beicon y salsas') + row('Doble', '10,00€', 'Pollo y carne') + row('Triple', '12,00€', 'Chuleta, pollo y carne') + row('Pepito mixto', '14,00€', 'Medio pan de barra: carne y pollo, col y zanahoria rallada, chorizo, maíz, queso amarillo, beicon y aguacate') + row('Pepito mixto especial · pan completo', '22,00€'), 'con papitas'),
  sec('🍌', 'Patacones', row('Patacón', '12,00€', 'Carne mechada o pollo, jamón y queso, ensalada, aguacate y salsas')),
  sec('🔥', 'Parrillas', row('Parrilla La Guaira', '30,00€', 'Pollo, carne y mariscos, con yuca frita o arepitas y patatas') + row('Parrilla Caracas', '25,00€', 'Morcilla, chorizo, pollo y carne, con yuca frita o arepitas y patatas'), 'para 2 personas'),
  sec('🍲', 'Platos', row('Merluza frita o rebozada', '14,00€', 'Contorno a elegir') + row('Pabellón criollo', '13,00€', 'Arroz, plátano frito, carne mechada y alubias negras') + row('Pollo frito (2 personas)', '12,00€', 'Con patatas fritas') + row('Costillas a la BBQ', '12,00€') + row('Pasticho de carne', '12,00€', 'Con pan de ajo') + row('Pollo al horno', '9,00€') + row('Pollo a la plancha', '9,00€') + row('Alitas BBQ', '8,00€')),
  sec('🥘', 'Arroces', row('Arroz La Guaira', '12,00€', 'Pollo y mariscos')),
  sec('🍮', 'Postres', `<p class="t">Quesillo · Tres leches · Arroz con leche · Bizcocho</p>`, '4,00€ cada uno'),
  sec('🧃', 'Jugos naturales', `<p class="t">Guanábana · Tamarindo · Fresa · Parchita · Mora · Piña · Avena · Papelón con limón <b>2,60€</b><br>Guayaba · Chicha <b>2,80€</b> · Naranja <b>2,50€</b></p>`),
  sec('🥤', 'Bebidas', `<p class="t">Batidos de chocolate, vainilla u Oreo <b>3,50€</b><br>Refrescos, zumos y agua con gas <b>2,50€</b> · Malta <b>2,70€</b> · Frescolita <b>2,80€</b> · Agua <b>1,50€</b></p>`),
  sec('🍺', 'Cervezas y licores', row('Polar Pilsen', '2,20€') + row('Polar Premium', '2,50€') + row('Cerveza Zulia', '2,70€') + row('Ron Santa Teresa 1796', '9,50€') + row("Buchanan's 12 años DeLuxe", '12,00€') + row("Ron Santa Teresa · Ron Cacique · Tequila Don Julio · Jack Daniel's", '7,00€') + row('Ron Negrita', '5,00€')),
];
module.exports = { row, carta };
