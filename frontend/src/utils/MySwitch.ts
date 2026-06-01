class mySwitch {
    funciones: (Function | null)[];

    /**
     * Constructor de mySwitch
     * @param {Array} a - Funciones por ejecutar
     */
    constructor(a: (Function | null)[] = []) {
        this.funciones = a;
    }

    /**
     * Devuelve la funcion en la posicion n del Array de funciones de mySwitch
     * @param {number} n - Posicion en el Array de funciones correspondiente a la funcion por ejecutar
     * @return {Function} La funcion por ejecutar
     */
    getFunction(n: number) {
        return this.funciones[n];
    }
}

export default mySwitch;