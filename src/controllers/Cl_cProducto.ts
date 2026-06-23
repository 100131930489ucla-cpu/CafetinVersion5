import I_vProducto  from "../interfaces/I_vProducto.js";
import Cl_mProducto from "../models/Cl_mProducto.js";
import Cl_sProducto from "../services/Cl_sProducto.js";

export default class Cl_cProducto {
    private vista: I_vProducto;
    private onVolver: () => void;

    constructor(vista: I_vProducto, onVolver: () => void) {
    this.vista = vista;
    this.onVolver = onVolver;
    this.vista.onAgregar(() => this.onAgregar());
    this.vista.onModificar(() => this.onModificar());
    this.vista.onEliminar(() => this.onEliminar());
    this.vista.onVolver(() => this.onVolver());
    this.vista.mostrar();
    this.cargarProductos();
    }
     private async cargarDatosPrueba(): Promise<void> {
        const productosPrueba = [
            { codigo: "EMP01", nombre: "Empanada", precioUnitario: 1.50, cantidad: 0, fechaRegistro: "2026-06-10T09:00:00.000Z" },
            { codigo: "JUG01", nombre: "Jugo", precioUnitario: 2.00, cantidad: 0, fechaRegistro: "2026-06-22T10:00:00.000Z" },
            { codigo: "CAF01", nombre: "Café pequeño", precioUnitario: 1.00, cantidad: 0, fechaRegistro: "2026-06-23T07:00:00.000Z" },
            { codigo: "CAF02", nombre: "Café grande", precioUnitario: 1.75, cantidad: 0, fechaRegistro: "2026-06-12T08:30:00.000Z" },
            { codigo: "TOR01", nombre: "Torta", precioUnitario: 2.50, cantidad: 0, fechaRegistro: "2026-06-13T14:00:00.000Z" },
            { codigo: "AGU01", nombre: "Agua", precioUnitario: 1.00, cantidad: 0, fechaRegistro: "2026-06-21T11:30:00.000Z" },
            { codigo: "REF01", nombre: "Refresco", precioUnitario: 1.50, cantidad: 0, fechaRegistro: "2026-06-20T09:15:00.000Z" },
            { codigo: "GAL01", nombre: "Galleta", precioUnitario: 1.25, cantidad: 0, fechaRegistro: "2026-06-11T12:00:00.000Z" }
        ];

        for (const producto of productosPrueba) {
            // Asumir que cada producto ya incluye `fechaRegistro` y pasar el objeto tal cual
            await Cl_sProducto.agregar(new Cl_mProducto({ ...producto } as any));
        }
        console.log("✅ Datos de prueba cargados en MockAPI");
    }


    private async cargarProductos(): Promise<void> {
        let resultado = await Cl_sProducto.obtenerProductos();
        
        // Si no hay productos, cargar datos de prueba (sin duplicar)
        if (resultado.ok && resultado.tabla.length === 0) {
            await this.cargarDatosPrueba();
            resultado = await Cl_sProducto.obtenerProductos();
        }
        
        if (resultado.ok) {
            this.vista.mostrarProductos(resultado.tabla);

            // Generar reporte de productos con más de una semana
            try {
                const ahora = new Date();
                const haceUnaSemana = new Date(ahora.getTime() - 7 * 24 * 60 * 60 * 1000);
                const filtrados = (resultado.tabla || []).filter((p: any) => {
                    if (!p.fechaRegistro) return false;
                    const d = new Date(p.fechaRegistro);
                    return !isNaN(d.getTime()) && d <= haceUnaSemana;
                });
                this.vista.mostrarReporteAntiguos(filtrados);
            } catch (_) {
                this.vista.mostrarReporteAntiguos([]);
            }
        } else {
            alert("Error al cargar productos");
        }
    }
    private async onAgregar(): Promise<void> {
        const producto = new Cl_mProducto({
            codigo: this.vista.codigo,
            nombre: this.vista.nombre,
            cantidad: 0,
            precioUnitario: this.vista.precioUnitario
        });
        const resultado = await Cl_sProducto.agregar(producto);
        alert(resultado.mensaje);
        if (resultado.ok) {
            this.vista.limpiar();
            this.cargarProductos();
        }
    }

    private async onModificar(): Promise<void> {
        const codigo = this.vista.codigo;
        if (!codigo || codigo.trim() === "") {
            alert("Ingrese un código válido para modificar");
            return;
        }

        const producto = new Cl_mProducto({
            codigo: this.vista.codigo,
            nombre: this.vista.nombre,
            cantidad: 0,
            precioUnitario: this.vista.precioUnitario
        });

        const resultado = await Cl_sProducto.modificarProducto(producto);
        alert(resultado.mensaje);
        if (resultado.ok) {
            this.vista.limpiar();
            this.cargarProductos();
        }
    }

    private async onEliminar(): Promise<void> {
        const codigo = this.vista.codigo;
        if (!codigo || codigo.trim() === "") {
            alert("Ingrese un código válido");
            return;
        }
        if (!confirm(`¿Eliminar producto con código ${codigo}?`)) return;
        const resultado = await Cl_sProducto.eliminarProducto(codigo);
        alert(resultado.mensaje);
        if (resultado.ok) {
            this.vista.limpiar();
            this.cargarProductos();
        }
    }
}