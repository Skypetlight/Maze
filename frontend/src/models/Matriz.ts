import Nodo from "./Nodo";

class Matriz {
    control: Nodo | null;
    solucion: number[] | null;
    dimension: number;

    /**
     * Constructor de Matriz
     * @param {number} d - Valor de la dimension
     * @param {Nodo} c - Nodo inicial (Posicion superior izquierda)
     * @param {Array} s - Array que contiene la solucion del laberinto
     */
    constructor(d: number = 0, c: Nodo | null = null, s: number[] | null = null) {
        this.control = c;
        this.solucion = s;
        this.dimension = d;
    }
}

export default Matriz;