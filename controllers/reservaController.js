class ReservaController {

    constructor() {
        this.view = new ReservaView();
        this.habitacionSeleccionada = null;
        this.fechaSeleccionada = null;

        // Escucha cuando el usuario hace click en "Reservar" desde DisponibilidadView
        document.addEventListener("abrirReserva", (e) => {
            this.habitacionSeleccionada = e.detail.habitacion;
            this.fechaSeleccionada = e.detail.fecha;
            this.view.abrirModal(this.habitacionSeleccionada, this.fechaSeleccionada);
        });

        // Cuando el usuario termina de escribir el CI
        this.view.onBuscarCI((ci) => {
            this.buscarCliente(ci);
        });

        // Cuando el usuario confirma la reserva
        this.view.onConfirmar((ci, nombre) => {
            this.confirmarReserva(ci, nombre);
        });
    }

    // PRIMERA LLAMADA AL BACKEND — buscar cliente por CI
    async buscarCliente(ci) {
        try {
            const response = await fetch(
                `http://localhost:8081/api/reservas/huesped/${ci}`
            );

            if (response.ok) {
                const cliente = await response.json();
                // Si el cliente existe, autocompleta el nombre
                if (cliente && cliente.nombreCompleto) {
                    this.view.autocompletarNombre(cliente.nombre);
                }
            }
            // Si no existe no pasa nada, el usuario escribe el nombre manualmente
        } catch (error) {
            // Si falla la búsqueda no bloqueamos, el usuario puede escribir el nombre
            console.log("Cliente no encontrado, ingreso manual.");
        }
    }

    // SEGUNDA LLAMADA AL BACKEND — crear la reserva
    async confirmarReserva(ci, nombre) {

        // Validaciones
        if (!ci) {
            this.view.mostrarError("El CI es obligatorio.");
            return;
        }
        if (!nombre) {
            this.view.mostrarError("El nombre completo es obligatorio.");
            return;
        }

        try {
            const response = await fetch(
                `http://localhost:8081/api/reservas/registrar`,
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        idHabitacion: Number(this.habitacionSeleccionada.id),
                        ci: ci,
                        nombreCompleto: nombre,
                        fechaIngreso: this.fechaSeleccionada
                    })
                }
            );

            if (!response.ok) {
                const error = await response.text();

                // CA-06 — si la habitación ya no está disponible
                if (response.status === 409) {
                    this.view.mostrarError(
                        "Esta habitación ya no está disponible. Por favor volvé a buscar."
                    );
                    return;
                }

                this.view.mostrarError("Error al crear la reserva.");
                return;
            }

            const reserva = await response.json();

            // Mostrar pantalla de éxito con el código único
            this.view.mostrarExito(reserva.codigo);

        } catch (error) {
            this.view.mostrarError("No se pudo conectar con el servidor.");
        }
    }
}

// Arrancar el controlador
const reservaApp = new ReservaController();