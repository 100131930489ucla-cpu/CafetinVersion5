import Cl_sProyecto from "./Cl_sProyecto.js";
import Cl_mPedido from "../models/Cl_mPedido.js";

export default class Cl_sPedido extends Cl_sProyecto {
  protected static apiUrl: string =
    "https://6a2af294b687a7d5cbc4b7bc.mockapi.io/cafetin/pedidos";

  static async agregar(
    nuevoPedido: Cl_mPedido,
  ): Promise<{ ok: boolean; mensaje: string }> {
    // ✅ VALIDACIÓN 1: Datos básicos obligatorios
    if (!nuevoPedido.nombreCliente || nuevoPedido.nombreCliente.trim() === "") {
      return { ok: false, mensaje: "El nombre del cliente es obligatorio" };
    }
    if (!nuevoPedido.tipoPago || nuevoPedido.tipoPago.trim() === "") {
      return { ok: false, mensaje: "El tipo de pago es obligatorio" };
    }
    if (nuevoPedido.getProductos().length === 0) {
      return { ok: false, mensaje: "Debe agregar al menos un producto" };
    }
    return super.agregar(nuevoPedido.toJSON());
  }
// ✅ NUEVO MÉTODO: Procesar (eliminar) un pedido por su ID
    static async procesarPedido(id: string): Promise<{ ok: boolean; mensaje: string }> {
        // 1. Obtener el registro por ID
        const registro = await super.obtenerPorId({ id });
        if (!registro.ok) {
            return { ok: false, mensaje: "No se encontró el registro" };
        }
        
        // 2. Verificar que sea un pedido
        if (registro.data.tabla !== "pedido") {
            return { ok: false, mensaje: "El ID no corresponde a un pedido" };
        }
        
        // 3. Eliminar el pedido
        return super.eliminarPorId({ id });
    }
    // ✅ NUEVO MÉTODO: Obtener porcentaje de solicitudes por producto
    static async obtenerPorcentajesProductos(): Promise<{ ok: boolean; tabla: any[] }> {
        const pedidosRes = await this.obtenerPedidos();
        if (!pedidosRes.ok) return { ok: false, tabla: [] };

        const pedidos = pedidosRes.tabla || [];
        const conteo: Record<string, number> = {};
        let totalVeces = 0;

        for (let i = 0; i < pedidos.length; i++) {
            const p = pedidos[i];
            if (!p.productos || !Array.isArray(p.productos)) continue;
            for (let j = 0; j < p.productos.length; j++) {
                const prod = p.productos[j];
                const codigo = String(prod.codigo || "0");
                const cantidad = Number(prod.cantidad) || 0;
                if (!conteo[codigo]) conteo[codigo] = 0;
                conteo[codigo] += cantidad;
                totalVeces += cantidad;
            }
        }

        const tabla: any[] = [];
        for (const key in conteo) {
            const codigo = String(key);
            const veces = conteo[key] || 0;
            const porcentaje = totalVeces > 0 ? (veces / totalVeces) * 100 : 0;
            tabla.push({ codigo, veces, porcentaje });
        }

        return { ok: true, tabla };
    }

      static async obtenerPedidos(): Promise<{ ok: boolean; tabla: any[] }> {
    return super.getTabla({ tabla: "pedido" });
  }

      static async eliminarPedido(id: string): Promise<{ ok: boolean; mensaje: string }> {
          return super.eliminarPorId({ id });
      }
}