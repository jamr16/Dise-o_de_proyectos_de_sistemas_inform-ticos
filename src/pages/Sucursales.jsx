function Sucursales() {

  const sucursales = [
    {
      id: 1,
      nombre: "Sucursal Centro",
      direccion: "Av. Principal 123"
    },
    {
      id: 2,
      nombre: "Sucursal Norte",
      direccion: "Calle Norte 456"
    },
    {
      id: 3,
      nombre: "Sucursal Sur",
      direccion: "Av. Sur 789"
    }
  ];

  return (

    <div className="container mt-4">

      <h2 className="text-primary">
        Catálogo de Sucursales
      </h2>

      <table className="table table-striped mt-4">

        <thead className="table-success">
          <tr>
            <th>ID</th>
            <th>Sucursal</th>
            <th>Dirección</th>
          </tr>
        </thead>

        <tbody>

          {sucursales.map((sucursal) => (

            <tr key={sucursal.id}>
              <td>{sucursal.id}</td>
              <td>{sucursal.nombre}</td>
              <td>{sucursal.direccion}</td>
            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );

}

export default Sucursales;