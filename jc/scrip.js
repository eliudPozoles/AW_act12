 
    // Aquí guardo los movimientos del usuario (ahorros y retiros)
    function obtenerMovimientos() {
      const datos = localStorage.getItem("misMovimientos");
      return datos ? JSON.parse(datos) : [];
    }

    // Guarda los movimientos en el navegador
    function guardarMovimientos(lista) {
      localStorage.setItem("misMovimientos", JSON.stringify(lista));
    }

    // Suma todos los movimientos para calcular el saldo (sin reduce)
    function calcularSaldo(lista) {
      let total = 0;
      for (let i = 0; i < lista.length; i++) {
        total += lista[i].cantidad;
      }
      return total;
    }

    // Muestra los movimientos en pantalla el .math abs para que no salga en negativo
  function mostrarMovimientos() {
  const lista = obtenerMovimientos();
  const ul = document.getElementById("listaMovimientos");
  ul.innerHTML = "";

  for (let i = 0; i < lista.length; i++) {
    const mov = lista[i];
    ul.innerHTML += `<li>${mov.tipo === "ahorro" ? "Guardado" : "Retirado"}: $${Math.abs(mov.cantidad)}</li>`;
  }

  const saldo = calcularSaldo(lista);
  document.getElementById("saldo").textContent = "Saldo actual: $" + saldo;

  console.log("Saldo actualizado:", saldo);
}


    // esto es para  para meter mi morralla
    function meterDinero() {
      const cantidad = parseInt(document.getElementById("cantidadMeter").value);
      if (!cantidad) {
        alert("Selecciona una cantidad válida para guardar.");
        return;
      }

      const lista = obtenerMovimientos();
      lista.push({
        tipo: "ahorro",
        cantidad: cantidad
      });

      guardarMovimientos(lista);
      mostrarMovimientos();
    }

    // esto me sirve para para sacar dinero
    function sacarDinero() {
      const cantidad = parseInt(document.getElementById("cantidadSacar").value);
      if (isNaN(cantidad) || cantidad <= 0) {
        alert("Escribe una cantidad válida para retirar.");
        return;
      }

      const lista = obtenerMovimientos();
      const saldo = calcularSaldo(lista);

      if (cantidad > saldo) {
        alert("No tienes suficiente dinero para retirar esa cantidad.");
        return;
      }

      lista.push({
        tipo: "retiro",
        cantidad: -cantidad
      });

      guardarMovimientos(lista);
      mostrarMovimientos();
      document.getElementById("cantidadSacar").value = "";
    }

    document.addEventListener("DOMContentLoaded", mostrarMovimientos);
  