export default class Cl_vProducto {
    ui;
    inCodigo;
    inNombre;
    inPrecioUnitario;
    btnAgregar;
    btnEliminar;
    btnModificar;
    btnVolver;
    tblRegistros;
    divReporteAntiguos;
    constructor() {
        this.ui = document.getElementById("productos");
        this.inCodigo = document.getElementById("producto_inCodigo");
        this.inNombre = document.getElementById("producto_inNombre");
        this.inPrecioUnitario = document.getElementById("producto_inPrecioUnitario");
        this.btnAgregar = document.getElementById("producto_btAgregar");
        this.btnEliminar = document.getElementById("producto_btEliminar");
        this.btnModificar = document.getElementById("producto_btModificar");
        this.btnVolver = document.getElementById("producto_btVolver");
        this.tblRegistros = document.getElementById("producto_tblRegistros");
        this.divReporteAntiguos = document.getElementById("producto_reporteAntiguos");
    }
    get codigo() { return this.inCodigo.value.trim(); }
    get nombre() { return this.inNombre.value; }
    get precioUnitario() { return parseFloat(this.inPrecioUnitario.value) || 0; }
    onAgregar(callback) { this.btnAgregar.onclick = callback; }
    onEliminar(callback) { this.btnEliminar.onclick = callback; }
    onModificar(callback) { this.btnModificar.onclick = callback; }
    onVolver(callback) { this.btnVolver.onclick = callback; }
    mostrar() { this.ui.removeAttribute("hidden"); }
    ocultar() { this.ui.setAttribute("hidden", "true"); }
    limpiar() {
        this.inCodigo.value = "";
        this.inNombre.value = "";
        this.inPrecioUnitario.value = "";
    }
    mostrarProductos(productos) {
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
    mostrarReporteAntiguos(productos) {
        if (!this.divReporteAntiguos)
            return;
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
//# sourceMappingURL=Cl_vProducto.js.map