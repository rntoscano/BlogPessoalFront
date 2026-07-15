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

function DeletarTema() {
  const navigate = useNavigate()

  const { id } = useParams<{ id: string }>()

  const { usuario, handleLogout } =
    useContext(AuthContext)

  const token = usuario.token

  const [tema, setTema] = useState<Tema>({} as Tema)
  const [isLoading, setIsLoading] =
    useState<boolean>(false)

  function retornar() {
    navigate("/temas")
  }

  async function buscarPorId(id: string) {
    try {
      await buscar(
        `/temas/${id}`,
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
        alert("Sua sessão expirou!")

        handleLogout()
        navigate("/")
      } else {
        alert("Não foi possível encontrar o tema.")
        retornar()
      }
    }
  }

  async function deletarTema() {
    if (id === undefined) {
      alert("Tema inválido.")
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

      alert("Tema deletado com sucesso!")
      retornar()
    } catch (erro) {
      console.error(erro)

      if (String(erro).includes("401")) {
        alert("Sua sessão expirou!")

        handleLogout()
        navigate("/")
      } else {
        alert("Erro ao deletar o tema!")
      }
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    if (token === "") {
      alert("Você precisa estar logado!")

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
            className="w-full bg-red-400 py-2 text-slate-100 hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-70"
          >
            Não
          </button>

          <button
            type="button"
            onClick={deletarTema}
            disabled={isLoading}
            className="flex w-full items-center justify-center bg-indigo-400 py-2 text-slate-100 hover:bg-indigo-800 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isLoading ? (
              <ClipLoader
                color="#ffffff"
                size={24}
              />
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