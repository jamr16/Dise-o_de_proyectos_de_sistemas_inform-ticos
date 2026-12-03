function Header() {

  const rol = localStorage.getItem("rol");

  return (

    <div className="d-flex justify-content-end p-4">

      <div className="d-flex align-items-center">

        <div
          className="rounded-circle bg-primary text-white d-flex justify-content-center align-items-center"
          style={{
            width: "60px",
            height: "60px",
            fontSize: "30px"
          }}
        >
          👤
        </div>

        <div className="ms-3">

          <h5 className="mb-0">
            Usuario
          </h5>

          <small>

            {rol === "administrador" &&
              "Administrador"}

            {rol === "gerente" &&
              "Gerente"}

            {rol === "empleado" &&
              "Empleado"}

            {" ▼"}

          </small>

        </div>

      </div>

    </div>

  );
}

export default Header;