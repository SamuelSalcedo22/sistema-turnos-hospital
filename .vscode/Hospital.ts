interface Paciente {
    id: number;
    nombre: string;
    prioridad: "normal" | "critico";
}

class Hospital {
    private colaNormal: Paciente[] = [];
    private colaPrioridad: Paciente[] = [];
    private contadorId: number = 1;

    // Registrar paciente
    registrarPaciente(nombre: string, prioridad: "normal" | "critico"): void {
        const nuevoPaciente: Paciente = {
            id: this.contadorId++,
            nombre,
            prioridad
        };

        if (prioridad === "critico") {
            this.colaPrioridad.push(nuevoPaciente);
            console.log(`Paciente crítico agregado: ${nombre}`);
        } else {
            this.colaNormal.push(nuevoPaciente);
            console.log(`Paciente normal agregado: ${nombre}`);
        }
    }
    atenderPaciente(): void {
        let pacienteAtendido: Paciente | undefined;

        if (this.colaPrioridad.length > 0) {
            pacienteAtendido = this.colaPrioridad.shift();
        } else if (this.colaNormal.length > 0) {
            pacienteAtendido = this.colaNormal.shift();
        }

        if (pacienteAtendido) {
            console.log(`Atendiendo a: ${pacienteAtendido.nombre} (ID: ${pacienteAtendido.id})`);
        } else {
            console.log("No hay pacientes en espera.");
        }
    }
    mostrarColas(): void {
        console.log("\n--- Pacientes Críticos ---");
        console.table(this.colaPrioridad);

        console.log("--- Pacientes Normales ---");
        console.table(this.colaNormal);
    }
}

const hospital = new Hospital();

hospital.registrarPaciente("Carlos", "normal");
hospital.registrarPaciente("Ana", "critico");
hospital.registrarPaciente("Luis", "normal");
hospital.registrarPaciente("Marta", "critico");

hospital.mostrarColas();

hospital.atenderPaciente();
hospital.atenderPaciente();
hospital.atenderPaciente();

hospital.mostrarColas();