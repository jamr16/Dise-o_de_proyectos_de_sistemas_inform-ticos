function Reabastecimiento() {

  const solicitudes = [
    {
      id: 1,
      origen: "Sucursal Centro",
      destino: "Sucursal Norte",
      cantidad: 20,
      estado: "Pendiente"
    },
    {
      id: 2,
      origen: "Sucursal Sur",
      destino: "Sucursal Centro",
      cantidad: 15,
      estado: "Aprobada"
    }
  ];

  return (

    <div className="container mt-4">

      <h1 className="text-primary">
        Solicitudes de Abastecimiento
      </h1>

      <hr />

      <div className="card p-4 shadow">

        <h3>Nueva Solicitud</h3>

        <input
          type="number"
          className="form-control mb-3"
          placeholder="ID Inventario Origen"
        />

        <input
          type="number"
          className="form-control mb-3"
          placeholder="ID Inventario Destino"
        />

        <input
          type="number"
          className="form-control mb-3"
          placeholder="Cantidad"
        />

        <textarea
          className="form-control mb-3"
          placeholder="Observaciones"
        />

        <button className="btn btn-primary">
          Crear Solicitud
        </button>

      </div>

      <div className="mt-5">

        <h3>Solicitudes Registradas</h3>

        <table className="table table-striped mt-3">

          <thead className="table-primary">

            <tr>
              <th>ID</th>
              <th>Origen</th>
              <th>Destino</th>
              <th>Cantidad</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>

          </thead>

          <tbody>

            {solicitudes.map((solicitud) => (

              <tr key={solicitud.id}>

                <td>{solicitud.id}</td>
                <td>{solicitud.origen}</td>
                <td>{solicitud.destino}</td>
                <td>{solicitud.cantidad}</td>
                <td>{solicitud.estado}</td>

                <td>

                  <button
                    className="btn btn-success btn-sm me-2"
                  >
                    Aprobar
                  </button>

                  <button
                    className="btn btn-danger btn-sm"
                  >
                    Rechazar
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>

  );

}

export default Reabastecimiento;