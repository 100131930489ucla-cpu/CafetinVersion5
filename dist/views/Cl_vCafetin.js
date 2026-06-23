export default class Cl_vCafetin {
    ui;
    btnRecargar;
    btnVolver;
    btnProcesar;
    inIdPedido;
    tblPedidos;
    lblTotalGeneral;
    lblCantidadPedidos;
    inCodigoProducto;
    btnBuscarProducto;
    inBuscarCedula;
    btnBuscarCedula;
    divProductoStats;
    spanTopProductoName;
    spanTopProductoIngreso;
    lblTotalRecaudado;
    constructor() {
        this.ui = document.getElementById("cafetin");
        this.btnRecargar = document.getElementById("cafetin_btnRecargar");
        this.btnVolver = document.getElementById("cafetin_btnVolver");
        this.btnProcesar = document.getElementById("cafetin_btnProcesar");
        this.inIdPedido = document.getElementById("cafetin_inIdPedido");
        this.tblPedidos = document.getElementById("cafetin_tblPedidos");
        this.lblTotalGeneral = document.getElementById("cafetin_lblTotalGeneral");
        this.lblCantidadPedidos = document.getElementById("cafetin_lblCantidadPedidos");
        this.inCodigoProducto = document.getElementById("cafetin_inCodigoProducto");
        this.btnBuscarProducto = document.getElementById("cafetin_btnBuscarProducto");
        this.inBuscarCedula = document.getElementById("cafetin_inBuscarCedula");
        this.btnBuscarCedula = document.getElementById("cafetin_btnBuscarCedula");
        this.divProductoStats = document.getElementById("cafetin_divProductoStats");
        this.spanTopProductoName = document.getElementById("cafetin_lblTopProductoName");
        this.spanTopProductoIngreso = document.getElementById("cafetin_lblTopProductoIngreso");
        this.lblTotalRecaudado = document.getElementById("cafetin_lblTotalRecaudado");
        // Nota: los listeners por fila se registran cuando el controlador llama
        // a `onProcesarPedidoRow` / `onEliminarPedidoRow`. Así mantenemos
        // event delegation pero sin almacenar callbacks como propiedades.
    }
    onRecargar(callback) {
        this.btnRecargar.onclick = callback;
    }
    onVolver(callback) {
        this.btnVolver.onclick = callback;
    }
    // ✅ NUEVO: Implementar onProcesarPedido
    onProcesarPedido(callback) {
        this.btnProcesar.onclick = () => {
            const id = this.inIdPedido.value.trim();
            if (id) {
                callback(id);
                this.inIdPedido.value = "";
            }
            else {
                alert("Ingrese un ID de pedido válido");
            }
        };
    }
    onBuscarProducto(callback) {
        this.btnBuscarProducto.onclick = () => {
            const c = this.inCodigoProducto.value.trim();
            if (!c)
                return alert('Ingrese un código');
            callback(c);
        };
    }
    onBuscarPedidoPorCedula(callback) {
        this.btnBuscarCedula.onclick = () => {
            const c = this.inBuscarCedula.value.trim();
            if (!c)
                return alert('Ingrese una cédula');
            callback(c);
        };
    }
    onProcesarPedidoRow(callback) {
        // Evitar registrar múltiples listeners
        if (this.tblPedidos.getAttribute('data-procesar-listener') === '1')
            return;
        this.tblPedidos.setAttribute('data-procesar-listener', '1');
        this.tblPedidos.addEventListener('click', (ev) => {
            const target = ev.target;
            if (!target)
                return;
            const btn = target.closest('button');
            if (!btn)
                return;
            if (!btn.classList.contains('cafetin_btnProcesarRow'))
                return;
            const id = btn.getAttribute('data-id') || '';
            callback(id);
        });
    }
    onEliminarPedidoRow(callback) {
        if (this.tblPedidos.getAttribute('data-eliminar-listener') === '1')
            return;
        this.tblPedidos.setAttribute('data-eliminar-listener', '1');
        this.tblPedidos.addEventListener('click', (ev) => {
            const target = ev.target;
            if (!target)
                return;
            const btn = target.closest('button');
            if (!btn)
                return;
            if (!btn.classList.contains('cafetin_btnEliminarRow'))
                return;
            const id = btn.getAttribute('data-id') || '';
            callback(id);
        });
    }
    mostrar() {
        this.ui.removeAttribute("hidden");
    }
    ocultar() {
        this.ui.setAttribute("hidden", "true");
    }
    // ✅ MODIFICADO: mostrarPedidos recibe any[] para incluir el id
    mostrarPedidos(pedidos, rate) {
        this.tblPedidos.innerHTML = "";
        if (pedidos.length === 0) {
            this.tblPedidos.innerHTML = `<tr><td colspan="8" class="text-center">No hay pedidos</td></tr>`;
            return;
        }
        for (let i = 0; i < pedidos.length; i++) {
            const p = pedidos[i];
            let productosStr = "";
            for (let j = 0; j < p.productos.length; j++) {
                const prod = p.productos[j];
                const subtotal = prod.cantidad * prod.precioUnitario;
                productosStr += `${prod.nombre} x${prod.cantidad}: ${subtotal}$<br>`;
            }
            productosStr = productosStr.slice(0, -2);
            let pagoStr = p.tipoPago;
            if (p.tipoPago === "PagoMovil") {
                pagoStr = `📱 Pago móvil<br>Ced: ${p.cedula ?? ''}<br>Tel: ${p.telefono ?? ''}<br>Banco: ${p.banco ?? ''}`;
            }
            else if (p.tipoPago === "Tarjeta") {
                pagoStr = `💳 Tarjeta<br>Ref: ${p.referencia ?? ''}`;
            }
            else if (p.tipoPago === "Transferencia") {
                pagoStr = `🏦 Transferencia<br>Ref: ${p.referencia ?? ''}<br>Banco: ${p.banco ?? ''}`;
            }
            const rateUsed = typeof rate === 'number' ? rate : 1;
            const totalUsd = Number(p.total) || 0;
            const totalBs = totalUsd * rateUsed;
            this.tblPedidos.innerHTML += `<tr>
                <td class="text-center"><strong>${p.id}</strong></td>
                <td>${p.cedula ?? ''}</td>
                <td>${p.nombreCliente}</td>
                <td>${pagoStr}</td>
                <td>${productosStr}</td>
                <td class="text-end">$${totalUsd.toFixed(2)}</td>
                <td class="text-end">Bs. ${totalBs.toFixed(2)}</td>
                <td class="text-center">
                    <button data-id="${p.id}" class="btn btn-sm btn-success cafetin_btnProcesarRow">Procesar</button>
                    <button data-id="${p.id}" class="btn btn-sm btn-danger cafetin_btnEliminarRow">Eliminar</button>
                </td>
            </tr>`;
        }
    }
    mostrarProductoStats(stats) {
        if (!this.divProductoStats)
            return;
        if (!stats || stats.length === 0) {
            this.divProductoStats.innerHTML = `<div class="text-muted">No hay datos</div>`;
            return;
        }
        let html = `<table class="table table-sm"><thead><tr><th>Código</th><th>Nombre</th><th>Ventas</th><th>Ingreso $</th></tr></thead><tbody>`;
        for (let i = 0; i < stats.length; i++) {
            const s = stats[i];
            html += `<tr><td>${s.codigo}</td><td>${s.nombre}</td><td class="text-end">${s.ventas}</td><td class="text-end">$${s.ingreso.toFixed(2)}</td></tr>`;
        }
        html += `</tbody></table>`;
        this.divProductoStats.innerHTML = html;
    }
    mostrarEstadisticas({ totalGeneral, totalGeneralBs, cantidadPedidos, topProducto, totalRecaudado }) {
        this.lblTotalGeneral.innerHTML = `$${totalGeneral.toFixed(2)}`;
        if (typeof totalGeneralBs === "number") {
            const el = document.getElementById("cafetin_lblTotalGeneralBs");
            if (el)
                el.innerHTML = `Bs. ${totalGeneralBs.toFixed(2)}`;
        }
        this.lblCantidadPedidos.innerHTML = cantidadPedidos.toString();
        if (this.spanTopProductoName) {
            this.spanTopProductoName.textContent = topProducto && topProducto.nombre ? String(topProducto.nombre) : 'Ningún dato';
        }
        if (this.spanTopProductoIngreso) {
            const ingreso = topProducto && typeof topProducto.ingreso === 'number' ? topProducto.ingreso : 0;
            this.spanTopProductoIngreso.textContent = `$${ingreso.toFixed(2)}`;
        }
        if (this.lblTotalRecaudado && typeof totalRecaudado === 'number') {
            this.lblTotalRecaudado.textContent = `$${totalRecaudado.toFixed(2)}`;
        }
    }
    mostrarError() {
        this.tblPedidos.innerHTML = `<tr><td colspan="8" class="text-center text-danger">Error al cargar datos</td></tr>`;
    }
}
//# sourceMappingURL=Cl_vCafetin.js.map