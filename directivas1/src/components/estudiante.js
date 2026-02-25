export class Estudiante {
    constructor(nombre, fisica, quimica, matematica) {
        this.nombre = nombre;
        this.fisica = fisica;
        this.quimica = quimica;
        this.matematica = matematica;
    }

    get promedio() {
        return (this.fisica + this.quimica + this.matematica) / 3;
    }

    get estado() {
        if (this.fisica >= 7 && this.quimica >= 7 && this.matematica >= 7) {
            return "Admitido";
        } else {
            return "Debe recuperar";
        }
    }

    tieneNotaAlta() {
        return this.fisica >= 8 || this.quimica >= 8 || this.matematica >= 8;
    }
}