import { useContext } from "react"
import { Link, useNavigate } from "react-router-dom"

import { AuthContext } from "../../contexts/AuthContext"

function Navbar() {
  const navigate = useNavigate()

  const { handleLogout } = useContext(AuthContext)

  function logout() {
    handleLogout()

    alert("O usuário foi desconectado com sucesso!")

    navigate("/")
  }

  return (
    <div className="flex w-full justify-center bg-indigo-900 py-4 text-white">
      <div className="container flex justify-between text-lg">
        <div className="mx-8">
          <Link
            to="/home"
            className="text-2xl font-bold hover:underline"
          >
            Blog Pessoal
          </Link>
        </div>

        <div className="mx-8 flex gap-4">
          <p>Postagens</p>
          <p>Temas</p>
          <p>Cadastrar tema</p>
          <p>Perfil</p>

          <Link
            to="/"
            onClick={logout}
            className="cursor-pointer hover:underline"
          >
            Sair
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Navbar