function Alertas() {

  const alertasInventario = [
    {
      producto: "Paracetamol",
      cantidad: 5,
      stockMinimo: 10
    },
    {
      producto: "Ibuprofeno",
      cantidad: 8,
      stockMinimo: 15
    }
  ];

  const alertasCaducidad = [
    {
      lote: "LoteA123",
      producto: "Amoxicilina",
      dias: 65
    },
    {
      lote: "LoteB456",
      producto: "Aspirina",
      dias: 30
    }
  ];

  return (

    <div className="container mt-4">

      <h1 className="text-primary">
        Centro de Alertas
      </h1>

      <hr />

      {/* Inventario Bajo */}

      <div className="card shadow p-4 mb-4">

        <h3 className="text-warning">
          ⚠ Inventario Bajo
        </h3>

        <table className="table table-striped mt-3">

          <thead className="table-warning">

            <tr>
              <th>Producto</th>
              <th>Cantidad</th>
              <th>Stock Mínimo</th>
            </tr>

          </thead>

          <tbody>

            {alertasInventario.map(
              (alerta, index) => (

                <tr key={index}>

                  <td>{alerta.producto}</td>
                  <td>{alerta.cantidad}</td>
                  <td>{alerta.stockMinimo}</td>

                </tr>

              )
            )}

          </tbody>

        </table>

      </div>

      {/* Caducidad */}

      <div className="card shadow p-4">

        <h3 className="text-danger">
          ⚠ Productos Próximos a Caducar
        </h3>

        <table className="table table-striped mt-3">

          <thead className="table-danger">

            <tr>
              <th>Lote</th>
              <th>Producto</th>
              <th>Días Restantes</th>
            </tr>

          </thead>

          <tbody>

            {alertasCaducidad.map(
              (alerta, index) => (

                <tr key={index}>

                  <td>{alerta.lote}</td>
                  <td>{alerta.producto}</td>
                  <td>{alerta.dias}</td>

                </tr>

              )
            )}

          </tbody>

        </table>

      </div>

    </div>

  );

}

export default Alertas;