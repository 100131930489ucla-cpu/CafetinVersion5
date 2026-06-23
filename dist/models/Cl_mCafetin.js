import Cl_mPedido from "./Cl_mPedido.js";
import Cl_mProducto from "./Cl_mProducto.js";
export default class Cl_mCafetin {
    pedidos = [];
    acDineroRecaudado = 0;
    static STORAGE_KEY = 'cafetin_totalRecaudado';
    constructor() {
        // Al crear el modelo, intentar cargar el acumulado desde sessionStorage
        // Usamos sessionStorage para que el valor se reinicie al cerrar la pestaña/ventana.
        try {
            const raw = sessionStorage.getItem(Cl_mCafetin.STORAGE_KEY);
            if (raw !== null) {
                const v = Number(raw);
                if (!isNaN(v))
                    this.acDineroRecaudado = v;
            }
        }
        catch (_) {
            // si sessionStorage no está disponible, dejamos el valor por defecto 0
        }
    }
    setPedidos(array) {
        this.pedidos = [];
        for (let i = 0; i < array.length; i++) {
            const pedidoData = array[i];
            const productos = pedidoData.productos.map((p) => new Cl_mProducto(p));
            this.pedidos.push(new Cl_mPedido({
                cedula: pedidoData.cedula,
                nombreCliente: pedidoData.nombreCliente,
                tipoPago: pedidoData.tipoPago,
                telefono: pedidoData.telefono,
                banco: pedidoData.banco,
                referencia: pedidoData.referencia,
                productos: productos
            }));
        }
    }
    getPedidos() {
        return [...this.pedidos];
    }
    agregarPedido(pedido) {
        this.pedidos.push(pedido);
    }
    totalGeneral() {
        let total = 0;
        for (let i = 0; i < this.pedidos.length; i++) {
            total += this.pedidos[i].total();
        }
        return total;
    }
    totalGeneralBs(rate) {
        let total = 0;
        for (let i = 0; i < this.pedidos.length; i++) {
            total += this.pedidos[i].totalBolivares(rate);
        }
        return total;
    }
    cantidadPedidos() {
        return this.pedidos.length;
    }
    // Devuelve estadísticas por producto: codigo, nombre, ventas (unidades), ingreso (USD)
    getAllProductoStats() {
        const mapa = {};
        for (let i = 0; i < this.pedidos.length; i++) {
            const pedido = this.pedidos[i];
            const productos = pedido.getProductos();
            for (let j = 0; j < productos.length; j++) {
                const prod = productos[j];
                const codigo = prod.codigo;
                const nombre = prod.nombre;
                const cantidad = prod.cantidad || 0;
                const ingreso = prod.subtotal() || 0;
                if (!mapa[codigo]) {
                    mapa[codigo] = { codigo, nombre, ventas: 0, ingreso: 0 };
                }
                mapa[codigo].ventas += cantidad;
                mapa[codigo].ingreso += ingreso;
            }
        }
        return Object.keys(mapa).map(k => mapa[k]);
    }
    getProductoStatsByCodigo(codigo) {
        const all = this.getAllProductoStats();
        const found = all.find(p => String(p.codigo) === String(codigo));
        return found || { codigo, nombre: '', ventas: 0, ingreso: 0 };
    }
    // Producto con más unidades vendidas
    topProducto() {
        const all = this.getAllProductoStats();
        if (all.length === 0)
            return null;
        all.sort((a, b) => b.ventas - a.ventas);
        return all[0];
    }
    // Procesar pedido a nivel de modelo: sumar total al acumulado y (opcional) eliminar localmente
    procesarPedido(pedidoData) {
        const total = Number(pedidoData?.total) || 0;
        this.acDineroRecaudado += total;
        // Persistir inmediatamente en sessionStorage (se reinicia al cerrar la pestaña)
        try {
            sessionStorage.setItem(Cl_mCafetin.STORAGE_KEY, String(this.acDineroRecaudado));
        }
        catch (_) {
            // ignorar errores de almacenamiento
        }
    }
    getDineroRecaudado() {
        return this.acDineroRecaudado;
    }
}
//# sourceMappingURL=Cl_mCafetin.js.map