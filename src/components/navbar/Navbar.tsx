import {
  useContext,
  type ReactNode,
} from "react"
import {
  Link,
  useNavigate,
} from "react-router-dom"

import { AuthContext } from "../../contexts/AuthContext"
import { ToastAlerta } from "../../utils/ToastAlerta"

function Navbar() {
  const navigate = useNavigate()

  const {
    usuario,
    handleLogout,
  } = useContext(AuthContext)

  function logout() {
    handleLogout()

    ToastAlerta(
      "O usuário foi desconectado com sucesso!",
      "info",
    )

    navigate("/")
  }

  let component: ReactNode = null

  if (usuario.token !== "") {
    component = (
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

            <Link
              to="/perfil"
              className="hover:underline"
            >
              Perfil
            </Link>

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

  return <>{component}</>
}

export default Navbar