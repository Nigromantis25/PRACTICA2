class Hotel {
  constructor(nombre, ciudad, habitacionesDisponibles) {
    this.nombre = nombre;
    this.ciudad = ciudad;
    this.habitacionesDisponibles = habitacionesDisponibles;
  }

  reservar(cantidad) {
    if (cantidad < 0) {
      console.log("Error: No se puede reservar una cantidad .");
      return false;
    }
    if (cantidad > this.habitacionesDisponibles) {
      console.log(
        `Error: Solo hay ${this.habitacionesDisponibles} habitaciones disponibles.`
      );
      return false;
    }
    this.habitacionesDisponibles -= cantidad;
    console.log(`[super] Reserva exitosa de ${cantidad} habitación(es).`);
    return true;
  }

  liberar(cantidad) {
    if (cantidad < 0) {
      console.log("Error: No se puede liberar una cantidad n");
      return false;
    }
    this.habitacionesDisponibles += cantidad;
    console.log(`[super] Se liberaron ${cantidad} habitación(es).`);
    return true;
  }

  info() {
    return (
      `Hotel: ${this.nombre}\n` +
      `Ciudad: ${this.ciudad}\n` +
      `Habitaciones Disponibles: ${this.habitacionesDisponibles}`
    );
  }
}

console.log(" Creando Hotel ");
const hotel = new Hotel("Grand Plaza", "Bogotá", 50);
console.log(hotel.info());

console.log(" Realizando Reservas ");
hotel.reservar(10);
console.log(hotel.info());

hotel.reservar(15);
console.log(hotel.info());

console.log(" Intentando reservar más de lo disponible si no se va estir y ni modo xd ");
hotel.reservar(30);

console.log(" Liberando Habitaciones ");
hotel.liberar(10);
console.log(hotel.info());

console.log(" Intentando liberar cantidad negativa ");
hotel.liberar(-5);
