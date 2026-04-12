class DisponibilidadController {
    constructor() {
        //el controlador crea la vista y el modelo
        this.view = new DisponibilidadView();
        this.precio = new Habitacion();

        //Le dice a la vista: "cuando haya un click, avisame"
        this.view.onBuscar((tipo, fecha) => {
            this.buscar(tipo, fecha);
        });
    }

    async buscar(tipo, fecha) {

        //1. valida fecha
        const hoy = new Date().toISOString().split('T')[0];
        if(!fecha){
            this.view.mostrarError("Por favor selecciona una fecha");
            return;
        }
        if(fecha<hoy){
            this.view.mostrarError("La fecha no puede ser menor a hoy.");
            return;
        }

        //2. Limpiar resultados anteriores
        this.view.limpiar();

        //3. llamar al backend
        try{
            const response = await fetch(
                `http://localhost:8081/api/disponibilidad/buscar?tipo=${tipo}&fecha=${fecha}`
            );

            if (!response.ok) {
                this.view.mostrarError("Error al conectar con el servidor.");
                return;
            }

            const data = await response.json();

            // 4. Convertir cada objeto JSON en una instancia del Modelo
            const habitaciones = data.map(h =>
                new Habitacion(h.id, h.numero, h.tipo, h.estado, h.precio)
            );

            // 5. Si no hay resultados
            if (habitaciones.length === 0) {
                this.view.mostrarError(`No hay habitaciones de tipo "${tipo}" disponibles para esa fecha. 
                Sugerencia: pruebe con otro tipo (Estandar, Vip, SuperVip) o seleccione una fecha diferente`
            );
                return;
            }

            // 6. Mandar los datos a la Vista para que dibuje las tarjetas
            this.view.renderizarHabitaciones(habitaciones);

        } catch (error) {
            this.view.mostrarError("No se pudo conectar con el servidor.");
        }

        }

}

// Arranca todo cuando el HTML ya está cargado
const app = new DisponibilidadController();