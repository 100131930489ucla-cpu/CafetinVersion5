import Cl_mCafetin from "../models/Cl_mCafetin.js";
import Cl_sPedido from "../services/Cl_sPedido.js";
export default class Cl_cCafetin {
    vista;
    modelo;
    onVolver;
    // Tasa de conversión USD -> Bs (por defecto 1). Cambiar según sea necesario.
    dolarToBs = 1;
    constructor(vista, onVolver) {
        this.vista = vista;
        this.modelo = new Cl_mCafetin();
        this.onVolver = onVolver;
        this.vista.onRecargar(() => this.cargarPantalla());
        this.vista.onVolver(() => this.onVolver());
        this.vista.onProcesarPedido((id) => this.procesarPedido(id)); // ← NUEVO
        this.vista.onProcesarPedidoRow((id) => this.procesarPedidoConRecaudacion(id));
        this.vista.onEliminarPedidoRow((id) => this.eliminarPedidoPorFila(id));
        this.vista.onBuscarProducto((codigo) => this.buscarProductoStats(codigo));
        this.vista.onBuscarPedidoPorCedula((cedula) => this.buscarPedidosPorCedula(cedula));
        this.vista.mostrar();
        this.cargarPantalla();
    }
    // Datos hardcode de prueba para pedidos (ubicados en el controlador por convención)
    async cargarDatosPruebaPedidos() {
        const pedidosPrueba = [
            {
                cedula: 1010101,
                nombreCliente: "Juan Perez",
                tipoPago: "efectivo",
                telefono: 12345678,
                banco: "",
                referencia: "",
                productos: [
                    { codigo: "CAF01", nombre: "Café pequeño", cantidad: 1, precioUnitario: 1.00, fechaRegistro: null },
                    { codigo: "GAL01", nombre: "Galleta", cantidad: 2, precioUnitario: 1.25, fechaRegistro: null }
                ]
            },
            {
                cedula: 2020202,
                nombreCliente: "María Gómez",
                tipoPago: "tarjeta",
                telefono: 87654321,
                banco: "BancoX",
                referencia: "REF123",
                productos: [
                    { codigo: "CAF02", nombre: "Café grande", cantidad: 1, precioUnitario: 1.75, fechaRegistro: null }
                ]
            }
        ];
        for (const p of pedidosPrueba) {
            // Convertir productos a instancias de modelo
            const productoModule = await import("../models/Cl_mProducto.js");
            const Cl_mProducto = productoModule.default;
            const productosModel = (p.productos || []).map((pr) => new Cl_mProducto({
                codigo: pr.codigo,
                nombre: pr.nombre,
                cantidad: pr.cantidad,
                precioUnitario: pr.precioUnitario,
                fechaRegistro: pr.fechaRegistro
            }));
            const Cl_mPedido = (await import("../models/Cl_mPedido.js")).default;
            const nuevo = new Cl_mPedido({
                cedula: p.cedula,
                nombreCliente: p.nombreCliente,
                tipoPago: p.tipoPago,
                telefono: p.telefono,
                banco: p.banco,
                referencia: p.referencia,
                productos: productosModel
            });
            // Agregar via servicio
            // eslint-disable-next-line no-await-in-loop
            await Cl_sPedido.agregar(nuevo);
        }
        console.log("✅ Datos de prueba de pedidos cargados desde controlador");
    }
    async cargarPantalla() {
        let resultado = await Cl_sPedido.obtenerPedidos();
        if (!resultado.ok) {
            this.vista.mostrarError();
            return;
        }
        // Si no hay pedidos, cargar datos de prueba desde el controlador y recargar
        if (resultado.ok && (!resultado.tabla || resultado.tabla.length === 0)) {
            await this.cargarDatosPruebaPedidos();
            resultado = await Cl_sPedido.obtenerPedidos();
        }
        // Guardar en el modelo (sin IDs)
        this.modelo.setPedidos(resultado.tabla);
        // Pasar los datos crudos (con ID) a la vista (incluye columna Bs)
        this.vista.mostrarPedidos(resultado.tabla, this.dolarToBs);
        this.vista.mostrarEstadisticas({
            totalGeneral: this.modelo.totalGeneral(),
            totalGeneralBs: this.modelo.totalGeneralBs(this.dolarToBs),
            cantidadPedidos: this.modelo.cantidadPedidos(),
            topProducto: this.modelo.topProducto(),
            totalRecaudado: this.modelo.getDineroRecaudado()
        });
    }
    // ✅ NUEVO MÉTODO: Procesar (eliminar) pedido
    async procesarPedido(id) {
        if (!id || id.trim() === "") {
            alert("Ingrese un ID de pedido válido");
            return;
        }
        if (!confirm(`¿Procesar el pedido con ID ${id}?`))
            return;
        const resultado = await Cl_sPedido.procesarPedido(id);
        alert(resultado.mensaje);
        if (resultado.ok) {
            await this.cargarPantalla();
        }
    }
    // Nuevo: procesar pedido y sumar al dinero recaudado
    async procesarPedidoConRecaudacion(id) {
        if (!id || id.trim() === "") {
            alert("ID inválido");
            return;
        }
        if (!confirm(`¿Procesar pedido con ID ${id}?`))
            return;
        // Obtener datos del pedido antes de eliminar
        const pedidoRes = await Cl_sPedido.obtenerPorId({ id });
        if (!pedidoRes.ok || !pedidoRes.data) {
            alert("No se pudo obtener el pedido");
            return;
        }
        const resultado = await Cl_sPedido.procesarPedido(id);
        if (resultado.ok) {
            // sumar total al modelo
            this.modelo.procesarPedido(pedidoRes.data);
            await this.cargarPantalla();
        }
    }
    // Nuevo: eliminar pedido sin sumar al recaudado
    async eliminarPedidoPorFila(id) {
        if (!id || id.trim() === "") {
            alert("ID inválido");
            return;
        }
        if (!confirm(`¿Eliminar pedido con ID ${id}?`))
            return;
        const resultado = await Cl_sPedido.eliminarPedido(id);
        alert(resultado.mensaje);
        if (resultado.ok)
            await this.cargarPantalla();
    }
    buscarProductoStats(codigo) {
        const stats = this.modelo.getProductoStatsByCodigo(codigo);
        // Si no hay ventas y no hay nombre, consideramos que el código no existe en los pedidos
        if (!stats || (Number(stats.ventas) === 0 && (!stats.nombre || stats.nombre === ''))) {
            alert(`producto no encontrado en los pedidos: ${codigo}`);
            return;
        }
        // En la vista mostramos un arreglo (consistencia con mostrarProductoStats)
        this.vista.mostrarProductoStats([stats]);
    }
    // Buscar pedidos por cédula y mostrarlos 
    async buscarPedidosPorCedula(cedula) {
        if (!cedula || cedula.trim() === '') {
            alert('Ingrese una cédula válida');
            return;
        }
        const resultado = await Cl_sPedido.obtenerPedidos();
        if (!resultado.ok) {
            alert('Error al obtener pedidos');
            return;
        }
        const todos = resultado.tabla || [];
        const filtrados = todos.filter((p) => String(p.cedula ?? '').trim() === String(cedula).trim());
        // Mostrar solo los pedidos filtrados usando el mismo método de la vista
        this.vista.mostrarPedidos(filtrados, this.dolarToBs);
    }
}
//# sourceMappingURL=Cl_cCafetin.js.map