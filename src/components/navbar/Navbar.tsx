import { useContext } from "react"
import { Link, useNavigate } from "react-router-dom"

import { AuthContext } from "../../contexts/AuthContext"

function Navbar() {
  const navigate = useNavigate()

  const { handleLogout } = useContext(AuthContext)

  function logout() {
    handleLogout()

    alert("O Usuário foi desconectado com sucesso!")

    navigate("/")
  }

  return (
    <div className="flex w-full justify-center bg-indigo-900 py-4 text-white">
      <div className="container mx-8 flex justify-between text-lg">
        <Link
          to="/home"
          className="text-2xl font-bold"
        >
          Blog Pessoal
        </Link>

        <div className="flex gap-4">
          <span>Postagens</span>

          <Link
            to="/temas"
            className="hover:underline"
          >
            Temas
          </Link>

          <Link
            to="/cadastrartema"
            className="hover:underline"
          >
            Cadastrar tema
          </Link>

          <span>Perfil</span>

          <Link
            to=""
            onClick={logout}
            className="hover:underline"
          >
            Sair
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Navbar