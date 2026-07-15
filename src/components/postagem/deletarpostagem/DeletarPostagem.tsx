import {
  useContext,
  useEffect,
  useState,
} from "react"
import {
  useNavigate,
  useParams,
} from "react-router-dom"
import { ClipLoader } from "react-spinners"

import { AuthContext } from "../../../contexts/AuthContext"
import type Postagem from "../../../models/Postagem"
import {
  buscar,
  deletar,
} from "../../../services/Service"
import { ToastAlerta } from "../../../utils/ToastAlerta"

function DeletarPostagem() {
  const navigate = useNavigate()
  const { id } = useParams<{ id: string }>()

  const { usuario, handleLogout } =
    useContext(AuthContext)

  const token = usuario.token

  const [isLoading, setIsLoading] =
    useState<boolean>(false)

  const [postagem, setPostagem] =
    useState<Postagem>({
      id: 0,
      titulo: "",
      texto: "",
      data: "",
      tema: null,
      usuario: null,
    })

  function retornar() {
    navigate("/postagens")
  }

  async function buscarPorId(
    postagemId: string,
  ) {
    try {
      await buscar(
        `/postagens/${postagemId}`,
        setPostagem,
        {
          headers: {
            Authorization: token,
          },
        },
      )
    } catch (erro) {
      console.error(erro)

      if (String(erro).includes("401")) {
        ToastAlerta("Sua sessão expirou!", "info")
        handleLogout()
        navigate("/")
      } else {
        ToastAlerta(
          "Não foi possível encontrar a postagem!",
          "erro",
        )

        retornar()
      }
    }
  }

  async function deletarPostagem() {
    if (id === undefined) {
      ToastAlerta("Postagem inválida!", "erro")
      retornar()
      return
    }

    setIsLoading(true)

    try {
      await deletar(
        `/postagens/${id}`,
        {
          headers: {
            Authorization: token,
          },
        },
      )

      ToastAlerta(
        "Postagem apagada com sucesso!",
        "sucesso",
      )

      retornar()
    } catch (erro) {
      console.error(erro)

      if (String(erro).includes("401")) {
        ToastAlerta("Sua sessão expirou!", "info")
        handleLogout()
        navigate("/")
      } else {
        ToastAlerta(
          "Erro ao deletar a postagem!",
          "erro",
        )
      }
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    if (token === "") {
      ToastAlerta(
        "Você precisa estar logado!",
        "info",
      )

      navigate("/")
    }
  }, [token, navigate])

  useEffect(() => {
    if (id !== undefined && token !== "") {
      buscarPorId(id)
    }
  }, [id, token])

  return (
    <div className="container mx-auto">
      <h1 className="my-4 text-center text-4xl font-bold">
        Deletar Postagem
      </h1>

      <p className="mb-4 text-center text-xl font-semibold">
        Você tem certeza de que deseja apagar a postagem a seguir?
      </p>

      <div className="mx-auto flex w-1/2 flex-col justify-between overflow-hidden rounded-2xl border">
        <header className="bg-indigo-800 px-6 py-2 text-2xl font-bold text-white">
          Postagem
        </header>

        <div className="h-full bg-slate-200 p-8">
          <p className="text-3xl">
            {postagem.titulo}
          </p>

          <p className="mt-4 text-xl">
            {postagem.texto}
          </p>
        </div>

        <div className="flex">
          <button
            type="button"
            onClick={retornar}
            disabled={isLoading}
            className="
              w-full
              bg-red-400
              py-2
              text-slate-100
              hover:bg-red-700
              disabled:cursor-not-allowed
              disabled:opacity-50
            "
          >
            Não
          </button>

          <button
            type="button"
            onClick={deletarPostagem}
            disabled={isLoading}
            className="
              flex
              w-full
              items-center
              justify-center
              bg-indigo-400
              py-2
              text-slate-100
              hover:bg-indigo-800
              disabled:cursor-not-allowed
              disabled:opacity-50
            "
          >
            {isLoading ? (
              <ClipLoader color="#ffffff" size={24} />
            ) : (
              "Sim"
            )}
          </button>
        </div>
      </div>
    </div>
  )
}

export default DeletarPostagem