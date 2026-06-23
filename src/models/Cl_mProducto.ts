export default class Cl_mProducto {
    private tabla: string = "producto";
    private _codigo: string = "";
    private _nombre: string = "";
    private _cantidad: number = 0;
    private _precioUnitario: number = 0;
    private _fechaRegistro: string | null = null;

    constructor({ codigo, nombre, cantidad, precioUnitario, fechaRegistro }: {
        codigo: string;
        nombre: string;
        cantidad: number;
        precioUnitario: number;
        fechaRegistro?: string | Date | null;
    }) {
        this.codigo = codigo;
        this.nombre = nombre;
        this.cantidad = cantidad;
        this.precioUnitario = precioUnitario;
        // Asignar fecha en formato ISO UTC.
        // Si se pasa `fechaRegistro` (Date o ISO string) usamos eso; si no, usamos la fecha actual.
        this._fechaRegistro = fechaRegistro === undefined ? new Date().toISOString()
            : (fechaRegistro === null ? null : (typeof fechaRegistro === 'string' ? new Date(fechaRegistro).toISOString() : fechaRegistro.toISOString()));
    }

    get codigo(): string { return this._codigo; }
    set codigo(value: string) { this._codigo = value; }

    get nombre(): string { return this._nombre; }
    set nombre(value: string) { this._nombre = value; }

    get cantidad(): number { return this._cantidad; }
    set cantidad(value: number) { this._cantidad = value; }

    get precioUnitario(): number { return this._precioUnitario; }
    set precioUnitario(value: number) { this._precioUnitario = value; }

    get fechaRegistro(): string | null { return this._fechaRegistro; }

    subtotal(): number {
        return this.cantidad * this.precioUnitario;
    }

    toJSON(): object {
        const base: any = {
            tabla: this.tabla,
            codigo: this._codigo,
            nombre: this._nombre,
            cantidad: this._cantidad,
            precioUnitario: this._precioUnitario
        };
        if (this._fechaRegistro) base.fechaRegistro = this._fechaRegistro;
        return base;
    }
}