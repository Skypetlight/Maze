import mySwitch from "../utils/MySwitch";
import { myPush } from "../utils/utils";

class Nodo {
    visitado: boolean;
    nodoFinal: boolean;
    tamanyo: number;
    ejeX: number;
    ejeY: number;
    conexiones: number[];
    norte?: Nodo;
    este?: Nodo;
    sur?: Nodo;
    oeste?: Nodo;
    switchN: mySwitch;

    /**
     * Constructor de Nodo
     * @param {number} t - Valor de tamaño
     * @param {number} x - Valor del eje X
     * @param {number} t - Valor del eje Y
     */
    constructor(t: number = 0, x: number = 0, y: number = 0) {
        this.visitado = true;
        this.nodoFinal = false;
        this.tamanyo = t;
        this.ejeX = x;
        this.ejeY = y;
        this.conexiones = [];
        this.norte = undefined;
        this.este = undefined;
        this.sur = undefined;
        this.oeste = undefined;
        this.switchN = new mySwitch([
            null,
            () => this.norte,
            () => this.este,
            () => this.sur,
            () => this.oeste
        ]);
    }

    /**
     * Indica para donde puede desplazarse el jugador en el laberinto
     * @return {Array} Las coordenadas de las posiciones que puede acceder
     */
    where() {
        let opc1: any[] = [], opc2, opc3, opc4, opc5;
        (this.norte) ? (this.norte.visitado) ? opc2 = myPush(opc1, 1) : opc2 = opc1 : opc2 = opc1;
        (this.este) ? (this.este.visitado) ? opc3 = myPush(opc2, 2) : opc3 = opc2 : opc3 = opc2;
        (this.sur) ? (this.sur.visitado) ? opc4 = myPush(opc3, 3) : opc4 = opc3 : opc4 = opc3;
        (this.oeste) ? (this.oeste.visitado) ? opc5 = myPush(opc4, 4) : opc5 = opc4 : opc5 = opc4;
        return opc5;
    }

    /**
     * Desplaza al nodo indicado según el número
     * @param {number} n - Coordenada correspondiente
     * @return {Nodo} El nodo a donde se requirió desplazarse
     */
    go(n: number) {
        const func = this.switchN.getFunction(n);
        return (func && typeof func === 'function') ? func() : null;
    }

    /**
     * Indica al nodo con cual esta conectado al nivel del laberinto
     * @param {number} num - Coordenada de donde viene
     */
    connect(num: number) {
        this.conexiones.push(num);
    }
}

export default Nodo;