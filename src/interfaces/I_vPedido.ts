export default interface I_vPedido {
    get nombreCliente(): string;
    get cedula(): number;
    get tipoPago(): string;
    get codigoProducto(): string;
    get cantidad(): number;
    get telefono(): number;
    get banco(): string;
    get referencia(): string;
    onAgregarProducto(callback: () => void): void;
    onEliminarProducto(callback: (codigo: string) => void): void; 
    onGuardar(callback: () => void): void;
    cargarProductosDisponibles(productos: any[]): void;
    mostrarProductosSeleccionados(productos: { 
        codigo: string;        
        nombre: string; 
        cantidad: number; 
        precioUnitario: number; 
        subtotal: number 
    }[]): void;
    actualizarTotalPedido(total: number): void;
    limpiarProductoInput(): void;
    limpiar(): void;
    onProductoSeleccionado(callback: (codigo: string) => void): void;
    mostrarPorcentajeProducto(percentage: number): void;
}
