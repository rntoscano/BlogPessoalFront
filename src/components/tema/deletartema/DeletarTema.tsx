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
import type Tema from "../../../models/Tema"
import {
  buscar,
  deletar,
} from "../../../services/Service"
import { ToastAlerta } from "../../../utils/ToastAlerta"

function DeletarTema() {
  const navigate = useNavigate()
  const { id } = useParams<{ id: string }>()

  const { usuario, handleLogout } =
    useContext(AuthContext)

  const token = usuario.token

  const [tema, setTema] = useState<Tema>({
    id: 0,
    descricao: "",
    postagem: null,
  })

  const [isLoading, setIsLoading] =
    useState<boolean>(false)

  function retornar() {
    navigate("/temas")
  }

  async function buscarPorId(temaId: string) {
    try {
      await buscar(
        `/temas/${temaId}`,
        setTema,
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
          "Não foi possível encontrar o tema!",
          "erro",
        )

        retornar()
      }
    }
  }

  async function deletarTema() {
    if (id === undefined) {
      ToastAlerta("Tema inválido!", "erro")
      retornar()
      return
    }

    setIsLoading(true)

    try {
      await deletar(
        `/temas/${id}`,
        {
          headers: {
            Authorization: token,
          },
        },
      )

      ToastAlerta(
        "Tema deletado com sucesso!",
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
          "Erro ao deletar o tema!",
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
        Deletar tema
      </h1>

      <p className="mb-4 text-center text-xl font-semibold">
        Você tem certeza de que deseja apagar o tema a seguir?
      </p>

      <div className="mx-auto flex w-1/3 flex-col justify-between overflow-hidden rounded-2xl border">
        <header className="bg-indigo-800 px-6 py-2 text-2xl font-bold text-white">
          Tema
        </header>

        <p className="h-full bg-slate-200 p-8 text-3xl">
          {tema.descricao}
        </p>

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
            onClick={deletarTema}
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

export default DeletarTema