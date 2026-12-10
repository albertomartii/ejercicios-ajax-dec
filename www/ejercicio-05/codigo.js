// Este código llega como texto y lo ejecuta eval()
function calcularFactorial(numeroBase) {
  return numeroBase <= 1 ? 1 : numeroBase * calcularFactorial(numeroBase - 1);
}

var horaDeEjecucion = new Date().toLocaleTimeString("es-ES");

// La última expresión es lo que devuelve eval
"Ejecutado a las " + horaDeEjecucion + " · 5! = " + calcularFactorial(5);
