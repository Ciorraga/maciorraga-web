/**
 * Ejemplo del proyecto destacado: lo que dice la documentación y lo que LevantIA saca de ello.
 * Sale de examples/municipal-library, la documentación ficticia del propio repositorio.
 */
export const traza = [
  { fuente: 'loans.md', cita: 'Un socio activo puede tener hasta 5 ejemplares a la vez.', tipo: 'Regla', salida: 'Con 5 ejemplares en préstamo, el socio no puede llevarse más.' },
  { fuente: 'loans.md', cita: 'Puede renovar un préstamo una vez, siempre que nadie haya reservado ese título.', tipo: 'Regla', salida: 'Se renueva una sola vez y solo si el título no está reservado.' },
  { fuente: 'reservations.md', cita: 'El primer socio de la cola tiene un plazo para recogerlo.', tipo: 'Pregunta abierta', salida: '¿Cuánto tiempo hay para recoger una reserva? Las fuentes no lo dicen.' },
];
