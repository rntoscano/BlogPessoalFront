import {
  useEffect,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react"
import { useNavigate } from "react-router-dom"
import { ClipLoader } from "react-spinners"

import type Usuario from "../../models/Usuario"
import { cadastrarUsuario } from "../../services/Service"
import { ToastAlerta } from "../../utils/ToastAlerta"

function Cadastro() {
  const navigate = useNavigate()

  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [confirmarSenha, setConfirmarSenha] = useState<string>("")

  const [usuario, setUsuario] = useState<Usuario>({
    id: 0,
    nome: "",
    usuario: "",
    senha: "",
    foto: "",
    postagem: null,
  })

  function retornar() {
    navigate("/")
  }

  function atualizarEstado(evento: ChangeEvent<HTMLInputElement>) {
    setUsuario({
      ...usuario,
      [evento.target.name]: evento.target.value,
    })
  }

  function handleConfirmarSenha(
    evento: ChangeEvent<HTMLInputElement>,
  ) {
    setConfirmarSenha(evento.target.value)
  }

  async function cadastrarNovoUsuario(
    evento: FormEvent<HTMLFormElement>,
  ) {
    evento.preventDefault()

    if (usuario.senha !== confirmarSenha) {
      ToastAlerta("As senhas não coincidem!", "erro")

      setUsuario({
        ...usuario,
        senha: "",
      })

      setConfirmarSenha("")
      return
    }

    if (usuario.senha.length < 8) {
      ToastAlerta(
        "A senha precisa ter no mínimo 8 caracteres!",
        "erro",
      )

      setUsuario({
        ...usuario,
        senha: "",
      })

      setConfirmarSenha("")
      return
    }

    setIsLoading(true)

    try {
      await cadastrarUsuario(
        "/usuarios/cadastrar",
        usuario,
        setUsuario,
      )

      ToastAlerta(
        "Usuário cadastrado com sucesso!",
        "sucesso",
      )
    } catch (erro) {
      console.error(erro)

      ToastAlerta(
        "Erro ao cadastrar o usuário! Verifique se o e-mail já está cadastrado.",
        "erro",
      )
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    if (usuario.id !== 0) {
      retornar()
    }
  }, [usuario.id])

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
      />

      <div className="flex flex-col items-center justify-center gap-8 py-8">
        <h2 className="text-5xl font-bold text-slate-900">
          Cadastrar
        </h2>

        <form
          className="flex w-2/3 flex-col gap-3"
          onSubmit={cadastrarNovoUsuario}
        >
          <div className="flex flex-col">
            <label htmlFor="nome" className="text-lg">
              Nome
            </label>

            <input
              type="text"
              id="nome"
              name="nome"
              placeholder="Nome"
              className="rounded border-2 border-slate-700 p-2"
              value={usuario.nome}
              onChange={atualizarEstado}
              required
            />
          </div>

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
              value={usuario.usuario}
              onChange={atualizarEstado}
              required
            />
          </div>

          <div className="flex flex-col">
            <label htmlFor="foto" className="text-lg">
              Foto
            </label>

            <input
              type="url"
              id="foto"
              name="foto"
              placeholder="Link da foto"
              className="rounded border-2 border-slate-700 p-2"
              value={usuario.foto}
              onChange={atualizarEstado}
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
              value={usuario.senha}
              onChange={atualizarEstado}
              minLength={8}
              required
            />
          </div>

          <div className="flex flex-col">
            <label htmlFor="confirmarSenha" className="text-lg">
              Confirmar senha
            </label>

            <input
              type="password"
              id="confirmarSenha"
              name="confirmarSenha"
              placeholder="Confirmar senha"
              className="rounded border-2 border-slate-700 p-2"
              value={confirmarSenha}
              onChange={handleConfirmarSenha}
              minLength={8}
              required
            />
          </div>

          <div className="mt-4 flex gap-3">
            <button
              type="button"
              onClick={retornar}
              disabled={isLoading}
              className="
                w-1/2
                rounded
                bg-red-400
                py-2
                text-white
                hover:bg-red-700
                disabled:cursor-not-allowed
                disabled:opacity-50
              "
            >
              Cancelar
            </button>

            <button
              type="submit"
              disabled={isLoading}
              className="
                flex
                w-1/2
                items-center
                justify-center
                rounded
                bg-indigo-400
                py-2
                text-white
                hover:bg-indigo-900
                disabled:cursor-not-allowed
                disabled:opacity-50
              "
            >
              {isLoading ? (
                <ClipLoader color="#ffffff" size={24} />
              ) : (
                "Cadastrar"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Cadastro