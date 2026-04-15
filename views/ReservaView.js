class ReservaView {

    constructor() {
        // Agarra todos los "ganchos" del modal en el HTML
        this.modal = document.getElementById("modal-reserva");
        this.btnCerrar = document.getElementById("btn-cerrar-modal");
        this.formReserva = document.getElementById("form-reserva");

        // Campos del resumen
        this.resumenHabitacion = document.getElementById("resumen-habitacion");
        this.resumenTipo = document.getElementById("resumen-tipo");
        this.resumenFecha = document.getElementById("resumen-fecha");
        this.resumenHoraIngreso = document.getElementById("resumen-hora-ingreso");
        this.resumenHoraSalida = document.getElementById("resumen-hora-salida");
        this.resumenPrecio = document.getElementById("resumen-precio");

        // Cerrar modal con el botón X
        this.btnCerrar.addEventListener("click", () => this.cerrarModal());
    }

    // 1. ABRIR MODAL — llena el resumen y muestra el modal
    abrirModal(habitacion, fecha) {
        this.inputCI = document.getElementById("input-ci");
        this.inputNombre = document.getElementById("input-nombre");
        this.btnConfirmar = document.getElementById("btn-confirmar");

        const horaIngreso = "14:00";
        const horaSalida = habitacion.tipo.toLowerCase() === "supervip" ? "20:00" : "02:00";

        this.resumenHabitacion.textContent = `Habitacion ${habitacion.numero}`;
        this.resumenTipo.textContent = habitacion.tipo;
        this.resumenFecha.textContent = fecha;
        this.resumenHoraIngreso.textContent = horaIngreso;
        this.resumenHoraSalida.textContent = horaSalida;
        this.resumenPrecio.textContent = `Bs ${habitacion.precio}`;

        // Limpiar campos y errores anteriores
        this.inputCI.value = "";
        this.inputNombre.value = "";
        document.getElementById("error-reserva").textContent = "";

        //Registrar el evento del CI aqui cuando el input ya existe
        this.inputCI.addEventListener("blur", () => {
            const ci = this.inputCI.value.trim();
            if(ci && this.buscarCICallback) this.buscarCICallback(ci);
        });

        this.btnConfirmar.addEventListener("click", () => {
            const ci = this.inputCI.value.trim();
            const nombre = this.inputNombre.value.trim();
            if (this.confirmarCallback) this.confirmarCallback(ci, nombre);
        });

        this.modal.classList.add("activo");
    }

    cerrarModal() {
        this.modal.classList.remove("activo");
    }

    // 2. ESCUCHAR CI — cuando el usuario sale del campo CI avisa al Controlador
    onBuscarCI(callback) {
        this.buscarCICallback = callback;
        }


    // Autocompleta el nombre si el cliente ya existe
    autocompletarNombre(nombre) {
        this.inputNombre.value = nombre;
    }

    // Escucha el click en Confirmar
    onConfirmar(callback) {
        this.confirmarCallback = callback;
    }

    // 3. MOSTRAR RESULTADO
    mostrarError(mensaje) {
        document.getElementById("error-reserva").textContent = mensaje;
    }

    mostrarExito(codigo) {
        this.formReserva.innerHTML = `
            <div class="reserva-exitosa">
                <p class="exito-titulo">Reserva confirmada!</p>
                <p class="exito-codigo">Codigo de referencia: <strong>${codigo}</strong></p>
                <button id="btn-nueva-busqueda">Volver a buscar</button>
            </div>
        `;
        document.getElementById("btn-nueva-busqueda").addEventListener("click", () => {
            this.cerrarModal();
        });
    }
}