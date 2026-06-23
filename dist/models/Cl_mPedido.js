export default class Cl_mPedido {
    tabla = "pedido";
    _cedula = 0;
    _nombreCliente = "";
    _tipoPago = "";
    _telefono = 0;
    _banco = "";
    _referencia = "";
    productos = [];
    constructor({ cedula, nombreCliente, tipoPago, telefono, banco, referencia, productos }) {
        this.cedula = cedula;
        this.nombreCliente = nombreCliente;
        this.tipoPago = tipoPago;
        this._telefono = telefono || 0;
        this._banco = banco || "";
        this._referencia = referencia || "";
        this.productos = productos;
    }
    get nombreCliente() { return this._nombreCliente; }
    set nombreCliente(value) { this._nombreCliente = value; }
    get tipoPago() { return this._tipoPago; }
    set tipoPago(value) { this._tipoPago = value; }
    get cedula() { return this._cedula; }
    set cedula(value) { this._cedula = value; }
    get telefono() { return this._telefono; }
    set telefono(value) { this._telefono = value; }
    get banco() { return this._banco; }
    set banco(value) { this._banco = value; }
    get referencia() { return this._referencia; }
    set referencia(value) { this._referencia = value; }
    getProductos() { return this.productos; }
    agregarProducto(producto) {
        for (let i = 0; i < this.productos.length; i++) {
            if (this.productos[i].codigo == producto.codigo) {
                this.productos[i].cantidad += producto.cantidad;
                return;
            }
        }
        this.productos.push(producto);
    }
    eliminarProducto(codigo) {
        const index = this.productos.findIndex(p => p.codigo === codigo);
        if (index !== -1) {
            this.productos.splice(index, 1);
        }
    }
    total() {
        let total = 0;
        for (let i = 0; i < this.productos.length; i++) {
            total += this.productos[i].subtotal();
        }
        return total;
    }
    totalBolivares(rate) {
        const usd = this.total();
        return usd * rate;
    }
    toJSON() {
        return {
            tabla: this.tabla,
            cedula: this.cedula,
            nombreCliente: this.nombreCliente,
            tipoPago: this.tipoPago,
            telefono: this.telefono,
            banco: this.banco,
            referencia: this.referencia,
            productos: this.productos.map(p => p.toJSON()),
            total: this.total()
        };
    }
}
//# sourceMappingURL=Cl_mPedido.js.map