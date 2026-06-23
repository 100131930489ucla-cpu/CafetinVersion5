import I_vPedido from "../interfaces/I_vPedido.js";

export default class Cl_vPedido implements I_vPedido {
    private inDatosPagomovil: HTMLDivElement;
    private inDatosTarjeta: HTMLDivElement;
    private inNombreCliente: HTMLInputElement;
    private inCedula: HTMLInputElement;
    private inTipoPago: HTMLSelectElement;
    private inTelefono: HTMLInputElement;
    private inBanco: HTMLInputElement;
    private inReferencia: HTMLInputElement;
    private selProducto: HTMLSelectElement;
    private inCantidad: HTMLInputElement;
    private btnAgregarProducto: HTMLButtonElement;
    private btnGuardar: HTMLButtonElement;
    private tblProductos: HTMLTableSectionElement;
    private lblTotal: HTMLElement;
    private lblPorcentaje: HTMLElement | null;

    constructor() {
        this.inDatosPagomovil = document.getElementById("pedido_inDatosPagomovil") as HTMLDivElement;
        this.inDatosTarjeta = document.getElementById("pedido_inDatosTarjeta") as HTMLDivElement;
        this.inNombreCliente = document.getElementById("pedido_inNombreCliente") as HTMLInputElement;
        this.inCedula = document.getElementById("pedido_inCedula") as HTMLInputElement;
        this.inTipoPago = document.getElementById("pedido_inTipoPago") as HTMLSelectElement;
        this.inTelefono = document.getElementById("pedido_inTelefono") as HTMLInputElement;
        this.inBanco = document.getElementById("pedido_inBanco") as HTMLInputElement;
        this.inReferencia = document.getElementById("pedido_inReferencia") as HTMLInputElement;
        this.selProducto = document.getElementById("pedido_selProducto") as HTMLSelectElement;
        this.inCantidad = document.getElementById("pedido_inCantidad") as HTMLInputElement;
        this.btnAgregarProducto = document.getElementById("pedido_btnAgregarProducto") as HTMLButtonElement;
        this.btnGuardar = document.getElementById("pedido_btnGuardar") as HTMLButtonElement;
        this.tblProductos = document.getElementById("pedido_tblProductos") as HTMLTableSectionElement;
        this.lblTotal = document.getElementById("pedido_lblTotal") as HTMLElement;
        this.lblPorcentaje = document.getElementById("pedido_lblPorcentaje") as HTMLElement | null;

        this.inTipoPago.onchange = () => this.mostrarDatosCampo(this.inTipoPago.value);
    }

    get nombreCliente(): string { return this.inNombreCliente.value; }
    get cedula(): number { return parseInt(this.inCedula.value) || 0; }
    get tipoPago(): string { return this.inTipoPago.value; }
    get telefono(): number { return parseInt(this.inTelefono?.value) || 0; }
    get banco(): string { return this.inBanco?.value || ""; }
    get referencia(): string { return this.inReferencia?.value || ""; }
    get codigoProducto(): string { return this.selProducto.value; }
    get cantidad(): number { return parseInt(this.inCantidad.value) || 0; }

    onAgregarProducto(callback: () => void): void { this.btnAgregarProducto.onclick = callback; }
    onEliminarProducto(callback: (codigo: string) => void): void {
        (window as any).eliminarProductoCallback = callback;
    }
    onGuardar(callback: () => void): void { this.btnGuardar.onclick = callback; }

    cargarProductosDisponibles(productos: any[]): void {
        this.selProducto.innerHTML = "";
        for (let i = 0; i < productos.length; i++) {
            const p = productos[i];
            this.selProducto.innerHTML += `<option value="${p.codigo}">${p.nombre} - $${p.precioUnitario}</option>`;
        }
    }

    mostrarProductosSeleccionados(productos: { codigo: string; nombre: string; cantidad: number; precioUnitario: number; subtotal: number }[]): void {
        this.tblProductos.innerHTML = "";
        for (let i = 0; i < productos.length; i++) {
            const item = productos[i];
            this.tblProductos.innerHTML += `<tr>
                <td>${item.nombre}</td>
                <td class="text-center">${item.cantidad}</td>
                <td class="text-end">$${item.precioUnitario.toFixed(2)}</td>
                <td class="text-end">$${item.subtotal.toFixed(2)}</td>
                <td class="text-center"><button class="btn-eliminar-producto" data-codigo="${item.codigo}">Eliminar</button></td>
            </tr>`;
        }
        const botones = document.querySelectorAll(".btn-eliminar-producto");
        for (let i = 0; i < botones.length; i++) {
            const btn = botones[i] as HTMLButtonElement;
            const codigo = btn.getAttribute("data-codigo") || "";
            console.log("Configurando botón con código:", codigo);
            btn.onclick = () => {
                console.log("Botón clickeado, código:", codigo);
                if ((window as any).eliminarProductoCallback) {
                    (window as any).eliminarProductoCallback(codigo);
                }
            };
        }
    }

    actualizarTotalPedido(total: number): void {
        this.lblTotal.innerHTML = total.toFixed(2);
    }

    limpiarProductoInput(): void {
        this.inCantidad.value = "1";
    }

    limpiar(): void {
        this.inCedula.value = "";
        this.inNombreCliente.value = "";
        if (this.inTelefono) this.inTelefono.value = "";
        if (this.inBanco) this.inBanco.value = "";
        if (this.inReferencia) this.inReferencia.value = "";
        this.inTipoPago.value = "";
        this.inCantidad.value = "1";
        this.tblProductos.innerHTML = "";
        this.lblTotal.innerHTML = "0.00";
    }
    onProductoSeleccionado(callback: (codigo: string) => void): void {
        this.selProducto.onchange = () => callback(this.codigoProducto);
    }

    mostrarPorcentajeProducto(percentage: number): void {
        if (!this.lblPorcentaje) return;
        if (!isFinite(percentage) || percentage <= 0) {
            this.lblPorcentaje.innerText = "0.00%";
        } else {
            this.lblPorcentaje.innerText = `${percentage.toFixed(2)}%`;
        }
    }
    mostrarDatosCampo(tipoPago: string): void {
        if(this.inDatosPagomovil) this.inDatosPagomovil.style.display = "none";
        if(this.inDatosTarjeta) this.inDatosTarjeta.style.display = "none";
        switch(tipoPago) {
            case "PagoMovil":
                if(this.inDatosPagomovil) this.inDatosPagomovil.style.display = "block";
                break;
            case "Tarjeta":
                if(this.inDatosTarjeta) this.inDatosTarjeta.style.display = "block";
                break;
        }
    }
}