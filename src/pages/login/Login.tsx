import {
  useContext,
  useEffect,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react"
import { Link, useNavigate } from "react-router-dom"
import { ClipLoader } from "react-spinners"

import { AuthContext } from "../../contexts/AuthContext"
import type UsuarioLogin from "../../models/UsuarioLogin"

function Login() {
  const navigate = useNavigate()

  const { usuario, handleLogin, isLoading } =
    useContext(AuthContext)

  const [usuarioLogin, setUsuarioLogin] =
    useState<UsuarioLogin>({
      id: 0,
      nome: "",
      usuario: "",
      senha: "",
      foto: "",
      token: "",
    })

  useEffect(() => {
    if (usuario.token !== "") {
      navigate("/home")
    }
  }, [usuario, navigate])

  function atualizarEstado(
    evento: ChangeEvent<HTMLInputElement>,
  ) {
    setUsuarioLogin({
      ...usuarioLogin,
      [evento.target.name]: evento.target.value,
    })
  }

  async function login(
    evento: FormEvent<HTMLFormElement>,
  ) {
    evento.preventDefault()

    await handleLogin(usuarioLogin)
  }

  return (
    <div className="grid min-h-screen grid-cols-1 lg:grid-cols-2">
      <div
        className="
          hidden
          bg-[url('https://i.imgur.com/ZZFAmzo.jpg')]
          bg-cover
          bg-center
          bg-no-repeat
          lg:block
        "
      ></div>

      <div className="flex flex-col items-center justify-center gap-4 py-8">
        <h2 className="text-5xl font-bold text-slate-900">
          Entrar
        </h2>

        <form
          className="flex w-2/3 flex-col gap-3"
          onSubmit={login}
        >
          <div className="flex flex-col">
            <label htmlFor="usuario" className="text-lg">
              Usuário
            </label>

            <input
              type="email"
              id="usuario"
              name="usuario"
              placeholder="E-mail"
              className="rounded border-2 border-slate-700 p-2"
              value={usuarioLogin.usuario}
              onChange={atualizarEstado}
              required
            />
          </div>

          <div className="flex flex-col">
            <label htmlFor="senha" className="text-lg">
              Senha
            </label>

            <input
              type="password"
              id="senha"
              name="senha"
              placeholder="Senha"
              className="rounded border-2 border-slate-700 p-2"
              value={usuarioLogin.senha}
              onChange={atualizarEstado}
              required
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="
              mt-4
              flex
              items-center
              justify-center
              rounded
              bg-indigo-400
              py-2
              text-white
              hover:bg-indigo-900
              disabled:cursor-not-allowed
              disabled:opacity-70
            "
          >
            {isLoading ? (
              <ClipLoader color="#ffffff" size={24} />
            ) : (
              "Entrar"
            )}
          </button>
        </form>

        <div className="flex w-2/3 items-center justify-center gap-2">
          <div className="w-full border-b border-slate-500"></div>

          <span className="text-slate-500">ou</span>

          <div className="w-full border-b border-slate-500"></div>
        </div>

        <p>
          Ainda não tem uma conta?{" "}
          <Link
            to="/cadastro"
            className="font-bold text-indigo-900 hover:underline"
          >
            Cadastre-se
          </Link>
        </p>
      </div>
    </div>
  )
}

export default Login