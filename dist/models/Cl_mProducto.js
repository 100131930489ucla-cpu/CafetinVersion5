export default class Cl_mProducto {
    tabla = "producto";
    _codigo = "";
    _nombre = "";
    _cantidad = 0;
    _precioUnitario = 0;
    _fechaRegistro = null;
    constructor({ codigo, nombre, cantidad, precioUnitario, fechaRegistro }) {
        this.codigo = codigo;
        this.nombre = nombre;
        this.cantidad = cantidad;
        this.precioUnitario = precioUnitario;
        // Asignar fecha en formato ISO UTC.
        // Si se pasa `fechaRegistro` (Date o ISO string) usamos eso; si no, usamos la fecha actual.
        this._fechaRegistro = fechaRegistro === undefined ? new Date().toISOString()
            : (fechaRegistro === null ? null : (typeof fechaRegistro === 'string' ? new Date(fechaRegistro).toISOString() : fechaRegistro.toISOString()));
    }
    get codigo() { return this._codigo; }
    set codigo(value) { this._codigo = value; }
    get nombre() { return this._nombre; }
    set nombre(value) { this._nombre = value; }
    get cantidad() { return this._cantidad; }
    set cantidad(value) { this._cantidad = value; }
    get precioUnitario() { return this._precioUnitario; }
    set precioUnitario(value) { this._precioUnitario = value; }
    get fechaRegistro() { return this._fechaRegistro; }
    subtotal() {
        return this.cantidad * this.precioUnitario;
    }
    toJSON() {
        const base = {
            tabla: this.tabla,
            codigo: this._codigo,
            nombre: this._nombre,
            cantidad: this._cantidad,
            precioUnitario: this._precioUnitario
        };
        if (this._fechaRegistro)
            base.fechaRegistro = this._fechaRegistro;
        return base;
    }
}
//# sourceMappingURL=Cl_mProducto.js.map