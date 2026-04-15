class Reserva {
    constructor(id, habitacionId, habitacionNumero, tipo, precio, nombreHuesped, ci, fechaIngreso, horaIngreso, horaSalida, codigoReferencia, estado) {
        this.id = id;
        this.habitacionId = habitacionId;
        this.habitacionNumero = habitacionNumero;
        this.tipo = tipo;
        this.precio = precio;
        this.nombreHuesped = nombreHuesped;
        this.ci = ci;
        this.fechaIngreso = fechaIngreso;
        this.horaIngreso = horaIngreso;
        this.horaSalida = horaSalida;
        this.codigoReferencia = codigoReferencia;
        this.estado = estado;
    }
}