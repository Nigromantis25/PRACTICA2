const lugarTuristico = {
  nombre: "Machu Picchu",
  ciudad: "Cusco",
  precioEntrada: 150,
  horario: "6:00 AM - 5:00 PM",
  calificaciones: [5, 4.5, 5, 4, 4.5, 5, 3.5],

  promedioCalificaciones() {
    const suma = this.calificaciones.reduce((a, b) => a + b, 0);
    return suma / this.calificaciones.length;
  },

  aplicarDescuento(porcentaje) {
    const descuento = this.precioEntrada * (porcentaje / 100);
    this.precioEntrada = this.precioEntrada - descuento;
    return this.precioEntrada;
  },

  info() {
    return (
      `Nombre: ${this.nombre}\n` +
      `Ciudad: ${this.ciudad}\n` +
      `Precio de Entrada: @@${this.precioEntrada.toFixed(2)}\n` +
      `Horario: ${this.horario}\n` +
      `Calificación Promedio: ${this.promedioCalificaciones().toFixed(2)}/5`
    );
  },
};

console.log(" Información del Lugar Turístico, la coca xd");
console.log(lugarTuristico.info());

console.log(" descuento del 10% ");
const precioConDescuento = lugarTuristico.aplicarDescuento(10);
console.log("Nuevo precio: @@" + precioConDescuento.toFixed(2));

console.log(" Información actualizada ");
console.log(lugarTuristico.info());
