import { useContext } from "react"
import { Link, useNavigate } from "react-router-dom"

import { AuthContext } from "../../contexts/AuthContext"
import { ToastAlerta } from "../../utils/ToastAlerta"

function Navbar() {
  const navigate = useNavigate()

  const { handleLogout } = useContext(AuthContext)

  function logout() {
    handleLogout()

    ToastAlerta(
      "O Usuário foi desconectado com sucesso!",
      "info",
    )

    navigate("/")
  }

  return (
    <div className="flex w-full justify-center bg-indigo-900 py-4 text-white">
      <div className="container mx-8 flex justify-between text-lg">
        <Link
          to="/home"
          className="text-2xl font-bold hover:underline"
        >
          Blog Pessoal
        </Link>

        <div className="flex gap-4">
          <Link
            to="/postagens"
            className="hover:underline"
          >
            Postagens
          </Link>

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

          <button
            type="button"
            onClick={logout}
            className="cursor-pointer hover:underline"
          >
            Sair
          </button>
        </div>
      </div>
    </div>
  )
}

export default Navbar