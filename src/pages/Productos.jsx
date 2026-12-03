import Layout from "../components/Layout";

function Productos() {

  const productos = [
    {
      id: 1,
      nombre: "Paracetamol",
      categoria: "Analgésico",
      precio: 25
    },
    {
      id: 2,
      nombre: "Ibuprofeno",
      categoria: "Antiinflamatorio",
      precio: 45
    },
    {
      id: 3,
      nombre: "Amoxicilina",
      categoria: "Antibiótico",
      precio: 80
    }
  ];

  return (

    <Layout>

      <h1 className="text-primary mb-4">
        Buscar Producto
      </h1>

      <div className="card shadow p-4">

        <input
          type="text"
          className="form-control mb-4"
          placeholder="Buscar por nombre de producto..."
        />

        <table className="table table-hover">

          <thead className="table-primary">

            <tr>
              <th>Producto</th>
              <th>Categoría</th>
              <th>Precio</th>
            </tr>

          </thead>

          <tbody>

            {productos.map((producto) => (

              <tr key={producto.id}>

                <td>{producto.nombre}</td>
                <td>{producto.categoria}</td>
                <td>${producto.precio}</td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </Layout>

  );

}

export default Productos;