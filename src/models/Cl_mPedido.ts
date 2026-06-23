import Cl_mProducto from "./Cl_mProducto.js";

export default class Cl_mPedido {
    private tabla: string = "pedido";
    private _cedula: number = 0;
    private _nombreCliente: string = "";
    private _tipoPago: string = "";
    private _telefono: number= 0;
    private _banco: string = "";
    private _referencia:string = "";
    private productos: Cl_mProducto[] = [];

    constructor({ cedula,nombreCliente, tipoPago, telefono, banco, referencia, productos }: {
        cedula:number;
        nombreCliente: string;
        tipoPago: string;
        telefono?: number;
        banco?: string;
        referencia?: string;
        productos: Cl_mProducto[];
    }) {
        this.cedula= cedula;
        this.nombreCliente = nombreCliente;
        this.tipoPago = tipoPago;
        this._telefono = telefono || 0;
        this._banco = banco || "";
        this._referencia = referencia || "";
        this.productos = productos;
    }

    get nombreCliente(): string { return this._nombreCliente; }
    set nombreCliente(value: string) { this._nombreCliente = value; }

    get tipoPago(): string { return this._tipoPago; }
    set tipoPago(value: string) { this._tipoPago = value; }

    get cedula(): number { return this._cedula; }
    set cedula(value: number) { this._cedula = value; }

    get telefono(): number { return this._telefono; }
    set telefono(value: number) { this._telefono = value; }

    get banco(): string { return this._banco; }
    set banco(value: string) { this._banco = value; }

    get referencia(): string { return this._referencia; }
    set referencia(value: string) { this._referencia = value; }

    getProductos(): Cl_mProducto[] { return this.productos; }

    agregarProducto(producto: Cl_mProducto): void {
        for(let i =0; i < this.productos.length; i++){
            if(this.productos[i].codigo == producto.codigo){
                this.productos[i].cantidad+= producto.cantidad
                return
            }
        }
        this.productos.push(producto)

            
    }

    eliminarProducto(codigo: string): void {
        const index = this.productos.findIndex(p => p.codigo === codigo);
        if (index !== -1) {
            this.productos.splice(index, 1);
        }
    }

    total(): number {
        let total = 0;
        for (let i = 0; i < this.productos.length; i++) {
            total += this.productos[i].subtotal();
        }
        return total;
    }

    totalBolivares(rate: number): number {
        const usd = this.total();
        return usd * rate;
    }

    toJSON(): object {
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