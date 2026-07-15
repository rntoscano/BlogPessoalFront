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
import type Postagem from "../../../models/Postagem"
import type Tema from "../../../models/Tema"
import {
  atualizar,
  buscar,
  cadastrar,
} from "../../../services/Service"

function FormPostagem() {
  const navigate = useNavigate()

  const { id } = useParams<{ id: string }>()

  const { usuario, handleLogout } =
    useContext(AuthContext)

  const token = usuario.token

  const [isLoading, setIsLoading] =
    useState<boolean>(false)

  const [temas, setTemas] =
    useState<Tema[]>([])

  const [tema, setTema] =
    useState<Tema>({} as Tema)

  const [postagem, setPostagem] =
    useState<Postagem>({
      id: 0,
      titulo: "",
      texto: "",
      data: "",
      tema: null,
      usuario: null,
    })

  async function buscarPostagemPorId(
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
        handleLogout()
        navigate("/")
      } else {
        alert("Não foi possível carregar a postagem.")
      }
    }
  }

  async function buscarTemaPorId(
    temaId: string,
  ) {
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
        handleLogout()
        navigate("/")
      } else {
        alert("Não foi possível carregar o tema.")
      }
    }
  }

  async function buscarTemas() {
    try {
      await buscar(
        "/temas",
        setTemas,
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
      } else {
        alert("Não foi possível carregar os temas.")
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
    if (token !== "") {
      buscarTemas()

      if (id !== undefined) {
        buscarPostagemPorId(id)
      }
    }
  }, [id, token])

  useEffect(() => {
    if (postagem.tema?.id) {
      setTema(postagem.tema)
    }
  }, [postagem.tema?.id])

  useEffect(() => {
    setPostagem((postagemAtual) => ({
      ...postagemAtual,
      tema: tema.id ? tema : postagemAtual.tema,
      usuario,
    }))
  }, [tema, usuario])

  function atualizarEstado(
    evento: ChangeEvent<HTMLInputElement>,
  ) {
    setPostagem({
      ...postagem,
      [evento.target.name]: evento.target.value,
      tema,
      usuario,
    })
  }

  function retornar() {
    navigate("/postagens")
  }

  async function gerarNovaPostagem(
    evento: FormEvent<HTMLFormElement>,
  ) {
    evento.preventDefault()

    if (!tema.id) {
      alert("Selecione um tema.")
      return
    }

    const postagemParaEnviar: Postagem = {
      ...postagem,
      tema,
      usuario,
    }

    setIsLoading(true)

    try {
      if (id !== undefined) {
        await atualizar(
          "/postagens",
          postagemParaEnviar,
          setPostagem,
          {
            headers: {
              Authorization: token,
            },
          },
        )

        alert("Postagem atualizada com sucesso!")
      } else {
        await cadastrar(
          "/postagens",
          postagemParaEnviar,
          setPostagem,
          {
            headers: {
              Authorization: token,
            },
          },
        )

        alert("Postagem cadastrada com sucesso!")
      }

      retornar()
    } catch (erro) {
      console.error(erro)

      if (String(erro).includes("401")) {
        alert("Sua sessão expirou!")

        handleLogout()
        navigate("/")
      } else {
        alert(
          id !== undefined
            ? "Erro ao atualizar a postagem!"
            : "Erro ao cadastrar a postagem!",
        )
      }
    } finally {
      setIsLoading(false)
    }
  }

  const carregandoTema =
    !tema.id || isLoading

  return (
    <div className="container mx-auto flex flex-col items-center">
      <h1 className="my-8 text-4xl font-bold">
        {id === undefined
          ? "Cadastrar Postagem"
          : "Editar Postagem"}
      </h1>

      <form
        className="flex w-1/2 flex-col gap-4"
        onSubmit={gerarNovaPostagem}
      >
        <div className="flex flex-col gap-2">
          <label htmlFor="titulo">
            Título da Postagem
          </label>

          <input
            type="text"
            id="titulo"
            name="titulo"
            placeholder="Título"
            className="rounded border-2 border-slate-700 p-2"
            value={postagem.titulo || ""}
            onChange={atualizarEstado}
            minLength={5}
            maxLength={100}
            required
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="texto">
            Texto da Postagem
          </label>

          <input
            type="text"
            id="texto"
            name="texto"
            placeholder="Texto"
            className="rounded border-2 border-slate-700 p-2"
            value={postagem.texto || ""}
            onChange={atualizarEstado}
            minLength={10}
            maxLength={1000}
            required
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="tema">
            Tema da Postagem
          </label>

          <select
            id="tema"
            name="tema"
            className="rounded border-2 border-slate-700 p-2"
            value={tema.id || ""}
            onChange={(evento) =>
              buscarTemaPorId(
                evento.currentTarget.value,
              )
            }
            required
          >
            <option value="" disabled>
              Selecione um tema
            </option>

            {temas.map((temaItem) => (
              <option
                key={temaItem.id}
                value={temaItem.id}
              >
                {temaItem.descricao}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          disabled={carregandoTema}
          className="flex items-center justify-center rounded bg-indigo-400 py-2 font-bold text-white hover:bg-indigo-800 disabled:cursor-not-allowed disabled:opacity-50"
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

export default FormPostagem