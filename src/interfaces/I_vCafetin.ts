export default interface I_vCafetin {
    onRecargar(callback: () => void): void;
    onVolver(callback: () => void): void;
    onProcesarPedido(callback: (id: string) => void): void; 
    onProcesarPedidoRow(callback: (id: string) => void): void;
    onEliminarPedidoRow(callback: (id: string) => void): void;
    mostrar(): void;
    ocultar(): void;
    mostrarPedidos(pedidos: any[], rate?: number): void;  // any[] para incluir el id
    mostrarEstadisticas({ totalGeneral, totalGeneralBs, cantidadPedidos, topProducto, totalRecaudado }: { totalGeneral: number; totalGeneralBs?: number; cantidadPedidos: number; topProducto?: { codigo: string; nombre: string; ventas: number; ingreso: number } | null; totalRecaudado?: number }): void;
    onBuscarProducto(callback: (codigo: string) => void): void;
    onBuscarPedidoPorCedula(callback: (cedula: string) => void): void;
    mostrarProductoStats(stats: { codigo: string; nombre: string; ventas: number; ingreso: number }[]): void;
    mostrarError(): void;
}