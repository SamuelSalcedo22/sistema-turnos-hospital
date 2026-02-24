var Hospital = /** @class */ (function () {
    function Hospital() {
        this.colaNormal = [];
        this.colaPrioridad = [];
        this.contadorId = 1;
    }
    // Registrar paciente
    Hospital.prototype.registrarPaciente = function (nombre, prioridad) {
        var nuevoPaciente = {
            id: this.contadorId++,
            nombre: nombre,
            prioridad: prioridad
        };
        if (prioridad === "critico") {
            this.colaPrioridad.push(nuevoPaciente);
            console.log("Paciente cr\u00EDtico agregado: ".concat(nombre));
        }
        else {
            this.colaNormal.push(nuevoPaciente);
            console.log("Paciente normal agregado: ".concat(nombre));
        }
    };
    Hospital.prototype.atenderPaciente = function () {
        var pacienteAtendido;
        if (this.colaPrioridad.length > 0) {
            pacienteAtendido = this.colaPrioridad.shift();
        }
        else if (this.colaNormal.length > 0) {
            pacienteAtendido = this.colaNormal.shift();
        }
        if (pacienteAtendido) {
            console.log("Atendiendo a: ".concat(pacienteAtendido.nombre, " (ID: ").concat(pacienteAtendido.id, ")"));
        }
        else {
            console.log("No hay pacientes en espera.");
        }
    };
    Hospital.prototype.mostrarColas = function () {
        console.log("\n--- Pacientes Críticos ---");
        console.table(this.colaPrioridad);
        console.log("--- Pacientes Normales ---");
        console.table(this.colaNormal);
    };
    return Hospital;
}());
var hospital = new Hospital();
hospital.registrarPaciente("Carlos", "normal");
hospital.registrarPaciente("Ana", "critico");
hospital.registrarPaciente("Luis", "normal");
hospital.registrarPaciente("Marta", "critico");
hospital.mostrarColas();
hospital.atenderPaciente();
hospital.atenderPaciente();
hospital.atenderPaciente();
hospital.mostrarColas();
