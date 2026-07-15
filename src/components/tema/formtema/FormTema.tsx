import {
  useContext,
  useEffect,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react"
import {
  useNavigate,
  useParams,
} from "react-router-dom"
import { ClipLoader } from "react-spinners"

import { AuthContext } from "../../../contexts/AuthContext"
import type Tema from "../../../models/Tema"
import {
  atualizar,
  buscar,
  cadastrar,
} from "../../../services/Service"

function FormTema() {
  const navigate = useNavigate()

  const [tema, setTema] = useState<Tema>({} as Tema)
  const [isLoading, setIsLoading] = useState<boolean>(false)

  const { usuario, handleLogout } = useContext(AuthContext)

  const token = usuario.token

  const { id } = useParams<{ id: string }>()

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
        handleLogout()
        navigate("/")
      }
    }
  }

  useEffect(() => {
    if (token === "") {
      alert("Você precisa estar logado!")
      navigate("/")
    }
  }, [token, navigate])

  useEffect(() => {
    if (id !== undefined) {
      buscarPorId(id)
    }
  }, [id])

  function atualizarEstado(
    evento: ChangeEvent<HTMLInputElement>,
  ) {
    setTema({
      ...tema,
      [evento.target.name]: evento.target.value,
    })
  }

  function retornar() {
    navigate("/temas")
  }

  async function gerarNovoTema(
    evento: FormEvent<HTMLFormElement>,
  ) {
    evento.preventDefault()

    setIsLoading(true)

    if (id !== undefined) {
      try {
        await atualizar(
          "/temas",
          tema,
          setTema,
          {
            headers: {
              Authorization: token,
            },
          },
        )

        alert("Tema atualizado com sucesso!")
      } catch (erro) {
        console.error(erro)

        if (String(erro).includes("401")) {
          handleLogout()
          navigate("/")
        } else {
          alert("Erro ao atualizar o Tema!")
        }
      }
    } else {
      try {
        await cadastrar(
          "/temas",
          tema,
          setTema,
          {
            headers: {
              Authorization: token,
            },
          },
        )

        alert("Tema cadastrado com sucesso!")
      } catch (erro) {
        console.error(erro)

        if (String(erro).includes("401")) {
          handleLogout()
          navigate("/")
        } else {
          alert("Erro ao cadastrar o Tema!")
        }
      }
    }

    setIsLoading(false)
    retornar()
  }

  return (
    <div className="container mx-auto flex flex-col items-center">
      <h1 className="my-8 text-4xl font-bold">
        {id === undefined
          ? "Cadastrar Tema"
          : "Editar Tema"}
      </h1>

      <form
        className="flex w-1/2 flex-col gap-4"
        onSubmit={gerarNovoTema}
      >
        <div className="flex flex-col gap-2">
          <label htmlFor="descricao">
            Descrição do Tema
          </label>

          <input
            type="text"
            id="descricao"
            name="descricao"
            placeholder="Descrição"
            className="rounded border-2 border-slate-700 p-2"
            value={tema.descricao || ""}
            onChange={atualizarEstado}
            required
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="
            flex
            items-center
            justify-center
            rounded
            bg-indigo-400
            py-2
            font-bold
            text-white
            hover:bg-indigo-800
            disabled:cursor-not-allowed
            disabled:opacity-70
          "
        >
          {isLoading ? (
            <ClipLoader
              color="#ffffff"
              size={24}
            />
          ) : id === undefined ? (
            "Cadastrar"
          ) : (
            "Atualizar"
          )}
        </button>
      </form>
    </div>
  )
}

export default FormTema