import Cl_sProyecto from "./Cl_sProyecto.js";
export default class Cl_sProducto extends Cl_sProyecto {
    static apiUrl = "https://6a2af294b687a7d5cbc4b7bc.mockapi.io/cafetin/productos";
    static async productoExiste({ productoId, }) {
        return super.existeId({
            tabla: "producto",
            tablaId: productoId,
            tablaIdName: "codigo",
        });
    }
    static async agregar(nuevoProducto) {
        // ✅ VALIDACIÓN 1: Datos básicos obligatorios
        if (nuevoProducto.precioUnitario <= 0) {
            return {
                ok: false,
                mensaje: "El precio debe ser un número positivo",
            };
        }
        if (!nuevoProducto.nombre || nuevoProducto.nombre.trim() === "") {
            return {
                ok: false,
                mensaje: "El nombre del producto es obligatorio",
            };
        }
        const chkExiste = await this.productoExiste({ productoId: nuevoProducto.codigo });
        if (chkExiste.ok && chkExiste.existe) {
            return {
                ok: false,
                mensaje: "Ya existe un producto con ese código",
            };
        }
        return super.agregar(nuevoProducto.toJSON());
    }
    static async eliminarProducto(productoId) {
        // ✅ VALIDACIÓN 1: ID válido
        if (!productoId || productoId.trim() === "") {
            return { ok: false, mensaje: "Código inválido" };
        }
        // ✅ VALIDACIÓN 2: Eliminar (la base de datos valida existencia)
        return super.eliminar(productoId, "producto", "codigo");
    }
    static async obtenerProductos() {
        return super.getTabla({ tabla: "producto" });
    }
    static async modificarProducto(producto) {
        // Validaciones simples
        if (!producto.codigo || producto.codigo.trim() === "") {
            return { ok: false, mensaje: "Código inválido" };
        }
        if (!producto.nombre || producto.nombre.trim() === "") {
            return { ok: false, mensaje: "El nombre del producto es obligatorio" };
        }
        if (producto.precioUnitario <= 0) {
            return { ok: false, mensaje: "El precio debe ser un número positivo" };
        }
        return super.modificar(producto.codigo, producto.toJSON(), "codigo");
    }
}
//# sourceMappingURL=Cl_sProducto.js.map