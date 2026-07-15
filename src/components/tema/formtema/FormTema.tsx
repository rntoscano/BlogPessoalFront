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
import { ToastAlerta } from "../../../utils/ToastAlerta"

function FormTema() {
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

  function atualizarEstado(
    evento: ChangeEvent<HTMLInputElement>,
  ) {
    setTema({
      ...tema,
      [evento.target.name]: evento.target.value,
    })
  }

  async function gerarNovoTema(
    evento: FormEvent<HTMLFormElement>,
  ) {
    evento.preventDefault()
    setIsLoading(true)

    try {
      if (id !== undefined) {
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

        ToastAlerta(
          "Tema atualizado com sucesso!",
          "sucesso",
        )
      } else {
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

        ToastAlerta(
          "Tema cadastrado com sucesso!",
          "sucesso",
        )
      }

      retornar()
    } catch (erro) {
      console.error(erro)

      if (String(erro).includes("401")) {
        ToastAlerta("Sua sessão expirou!", "info")
        handleLogout()
        navigate("/")
      } else {
        ToastAlerta(
          id !== undefined
            ? "Erro ao atualizar o tema!"
            : "Erro ao cadastrar o tema!",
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
            value={tema.descricao}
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
            disabled:opacity-50
          "
        >
          {isLoading ? (
            <ClipLoader color="#ffffff" size={24} />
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