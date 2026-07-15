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
import { ToastAlerta } from "../../../utils/ToastAlerta"

function FormPostagem() {
  const navigate = useNavigate()
  const { id } = useParams<{ id: string }>()

  const { usuario, handleLogout } =
    useContext(AuthContext)

  const token = usuario.token

  const [isLoading, setIsLoading] =
    useState<boolean>(false)

  const [temas, setTemas] = useState<Tema[]>([])

  const [tema, setTema] = useState<Tema>({
    id: 0,
    descricao: "",
    postagem: null,
  })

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
        ToastAlerta("Sua sessão expirou!", "info")
        handleLogout()
        navigate("/")
      } else {
        ToastAlerta(
          "Não foi possível carregar a postagem!",
          "erro",
        )

        retornar()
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
        ToastAlerta("Sua sessão expirou!", "info")
        handleLogout()
        navigate("/")
      } else {
        ToastAlerta(
          "Não foi possível carregar os temas!",
          "erro",
        )
      }
    }
  }

  function atualizarEstado(
    evento: ChangeEvent<HTMLInputElement>,
  ) {
    setPostagem({
      ...postagem,
      [evento.target.name]: evento.target.value,
    })
  }

  function selecionarTema(
    evento: ChangeEvent<HTMLSelectElement>,
  ) {
    const temaSelecionado = temas.find(
      (temaItem) =>
        temaItem.id === Number(evento.target.value),
    )

    if (temaSelecionado) {
      setTema(temaSelecionado)
    }
  }

  async function gerarNovaPostagem(
    evento: FormEvent<HTMLFormElement>,
  ) {
    evento.preventDefault()

    if (tema.id === 0) {
      ToastAlerta(
        "Selecione um tema para a postagem!",
        "info",
      )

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

        ToastAlerta(
          "Postagem atualizada com sucesso!",
          "sucesso",
        )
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

        ToastAlerta(
          "Postagem cadastrada com sucesso!",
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
            ? "Erro ao atualizar a postagem!"
            : "Erro ao cadastrar a postagem!",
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
  }, [postagem.tema])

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
            value={postagem.titulo}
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
            value={postagem.texto}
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
            onChange={selecionarTema}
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

export default FormPostagem