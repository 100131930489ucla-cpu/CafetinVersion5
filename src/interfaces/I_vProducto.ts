export default interface I_vProducto {
    get codigo(): string;
    get nombre(): string;
    get precioUnitario(): number;
    onAgregar(callback: () => void): void;
    onEliminar(callback: () => void): void;
    onModificar(callback: () => void): void;
    onVolver(callback: () => void): void;
    mostrar(): void;
    ocultar(): void;
    limpiar(): void;
    mostrarProductos(productos: any[]): void;
    mostrarReporteAntiguos(productos: any[]): void;
}
