function determinarClima(temperatura) {
  if (temperatura >= -10 && temperatura <= 15) {
    return "Frío";
  } else if (temperatura >= 16 && temperatura <= 25) {
    return "Templado";
  } else if (temperatura >= 26 && temperatura <= 40) {
    return "Calor";
  } else {
    return "Temperatura fuera de rango, creo que se ha estido XD";
  }
}
console.log("Temperatura: -5 °C -> Clima: " + determinarClima(-5));
console.log("Temperatura: 20 °C -> Clima: " + determinarClima(20));
console.log("Temperatura: 35 °C -> Clima: " + determinarClima(35));
console.log("Temperatura: 50 °C -> Clima: " + determinarClima(50));
