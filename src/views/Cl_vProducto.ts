import I_vProducto from "../interfaces/I_vProducto.js";

export default class Cl_vProducto implements I_vProducto {
    private ui: HTMLElement;
    private inCodigo: HTMLInputElement;
    private inNombre: HTMLInputElement;
    private inPrecioUnitario: HTMLInputElement;
    private btnAgregar: HTMLButtonElement;
    private btnEliminar: HTMLButtonElement;   
    private btnModificar: HTMLButtonElement;
    private btnVolver: HTMLButtonElement;
    private tblRegistros: HTMLTableSectionElement;
    private divReporteAntiguos: HTMLElement;

    constructor() {
        this.ui = document.getElementById("productos") as HTMLElement;
        this.inCodigo = document.getElementById("producto_inCodigo") as HTMLInputElement;
        this.inNombre = document.getElementById("producto_inNombre") as HTMLInputElement;
        this.inPrecioUnitario = document.getElementById("producto_inPrecioUnitario") as HTMLInputElement;
        this.btnAgregar = document.getElementById("producto_btAgregar") as HTMLButtonElement;
        this.btnEliminar = document.getElementById("producto_btEliminar") as HTMLButtonElement;
        this.btnModificar = document.getElementById("producto_btModificar") as HTMLButtonElement;
        this.btnVolver = document.getElementById("producto_btVolver") as HTMLButtonElement;
        this.tblRegistros = document.getElementById("producto_tblRegistros") as HTMLTableSectionElement;
        this.divReporteAntiguos = document.getElementById("producto_reporteAntiguos") as HTMLElement;
    }

    get codigo(): string { return this.inCodigo.value.trim(); }
    get nombre(): string { return this.inNombre.value; }
    get precioUnitario(): number { return parseFloat(this.inPrecioUnitario.value) || 0; }

    onAgregar(callback: () => void): void { this.btnAgregar.onclick = callback; }
    onEliminar(callback: () => void): void { this.btnEliminar.onclick = callback; }
    onModificar(callback: () => void): void { this.btnModificar.onclick = callback; }
    onVolver(callback: () => void): void { this.btnVolver.onclick = callback; }

    mostrar(): void { this.ui.removeAttribute("hidden"); }
    ocultar(): void { this.ui.setAttribute("hidden", "true"); }

    limpiar(): void {
        this.inCodigo.value = "";
        this.inNombre.value = "";
        this.inPrecioUnitario.value = "";
    }

    mostrarProductos(productos: any[]): void {
        this.tblRegistros.innerHTML = "";
        for (let i = 0; i < productos.length; i++) {
            const p = productos[i];
            this.tblRegistros.innerHTML += `<tr>
                <td>${p.codigo}</td>
                <td>${p.nombre}</td>
                <td class="text-end">$${p.precioUnitario.toFixed(2)}</td>
            </tr>`;
        }
    }

    mostrarReporteAntiguos(productos: any[]): void {
        if (!this.divReporteAntiguos) return;
        if (!productos || productos.length === 0) {
            this.divReporteAntiguos.innerHTML = `<div class="text-muted">No hay productos con más de una semana</div>`;
            return;
        }
        let html = `<h5 class="mt-3">Productos con más de una semana</h5>`;
        html += `<table class="table table-sm"><thead><tr><th>Código</th><th>Nombre</th><th>Fecha registro</th></tr></thead><tbody>`;
        for (let i = 0; i < productos.length; i++) {
            const p = productos[i];
            html += `<tr><td>${p.codigo}</td><td>${p.nombre}</td><td>${p.fechaRegistro}</td></tr>`;
        }
        html += `</tbody></table>`;
        this.divReporteAntiguos.innerHTML = html;
    }
}
