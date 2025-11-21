function actualizarSaldoHTML(){
    const saldo= parseFloat(localStorage.getItem('saldo')) || 0;
    document.getElementById('saldoActual').innerText= `$${saldo.toFixed(2)}`;
}

document.addEventListener("DOMContentLoaded", () => {
    actualizarSaldoHTML(); // carga el saldo al inicio de la pagina
    historial(); 
});

document.getElementById('formDepositar').addEventListener('submit', function(e){
    e.preventDefault();
    agregarDinero();
});

function agregarDinero(){
    const moneda= document.getElementById('moneda');
    const cantidad= parseFloat(moneda.value);
    const saldoActual= parseFloat(localStorage.getItem('saldo')) || 0;
    const nuevoSaldo= saldoActual + cantidad;
    localStorage.setItem('saldo', nuevoSaldo.toString());

    const transaccion={
        tipo:'Deposito',
        cantidad: cantidad.toFixed(2)
    };
    
    let historialTransacciones= JSON.parse(localStorage.getItem('historial')) || [];
    historialTransacciones.push(transaccion);
    localStorage.setItem('historial', JSON.stringify(historialTransacciones));
    historial();
    actualizarSaldoHTML();
}

document.getElementById('btnRetirar').addEventListener('click', retirarDinero);
function retirarDinero(){
    const cantidadRetiro= parseFloat(document.getElementById('cantidadRetiro').value); 
    const saldoActual= parseFloat(localStorage.getItem('saldo')) || 0;
    if(isNaN(cantidadRetiro) || cantidadRetiro <=0){
        alert('Ingrese una cantidad válida para retirar.');
        return;
    } 
    
    if(cantidadRetiro > saldoActual){
        alert('Saldo insuficiente para realizar el retiro.');
        return;
    }else{
        const nuevoSaldo= saldoActual - cantidadRetiro;
        localStorage.setItem('saldo', nuevoSaldo.toString());

        const transaccion={
            tipo:'Retiro',
            cantidad: (-cantidadRetiro).toFixed(2)
        };
        
        let historialTransacciones= JSON.parse(localStorage.getItem('historial')) || [];
        historialTransacciones.push(transaccion);
        localStorage.setItem('historial', JSON.stringify(historialTransacciones));
        historial();
        document.getElementById('cantidadRetiro').value='';
        actualizarSaldoHTML();
    }
}

function historial(){
    const lista= document.getElementById('historialTransacciones');
    const historial= JSON.parse(localStorage.getItem('historial')) || [];

    if(historial.length===0){
        lista.innerHTML='<p>No hay transacciones registradas.</p>';
        return;
    }
    let tabla;
    tabla=`<table border="1" >
        <tr>
            <th>Tipo</th>
            <th>Cantidad</th>
        </tr>`;
        historial.forEach((transaccion, index)=>{
            tabla+=`<tr>
            <td>${transaccion.tipo}</td>
            <td>$${Math.abs(transaccion.cantidad).toFixed(2)}</td>
            </tr>`;
        })
        tabla+=`</table>`
        lista.innerHTML=tabla;
}