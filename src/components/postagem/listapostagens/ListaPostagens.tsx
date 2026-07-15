import {
  useContext,
  useEffect,
  useState,
} from "react"
import { useNavigate } from "react-router-dom"
import { SyncLoader } from "react-spinners"

import { AuthContext } from "../../../contexts/AuthContext"
import type Postagem from "../../../models/Postagem"
import { buscar } from "../../../services/Service"
import CardPostagem from "../cardpostagem/CardPostagem"

function ListaPostagens() {
  const navigate = useNavigate()

  const [isLoading, setIsLoading] =
    useState<boolean>(false)

  const [postagens, setPostagens] =
    useState<Postagem[]>([])

  const { usuario, handleLogout } =
    useContext(AuthContext)

  const token = usuario.token

  async function buscarPostagens() {
    setIsLoading(true)

    try {
      await buscar(
        "/postagens",
        setPostagens,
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
        alert("Erro ao carregar as postagens.")
      }
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    if (token === "") {
      alert("Você precisa estar logado!")
      navigate("/")
      return
    }

    buscarPostagens()
  }, [token])

  return (
    <div className="my-4 flex w-full justify-center">
      <div className="container mx-2 flex flex-col">
        {isLoading && (
          <div className="my-8 flex justify-center">
            <SyncLoader
              color="#312e81"
              size={24}
            />
          </div>
        )}

        {!isLoading && postagens.length === 0 && (
          <span className="my-8 text-center text-3xl">
            Nenhuma Postagem foi encontrada!
          </span>
        )}

        {!isLoading && (
          <div className="container mx-auto my-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {postagens.map((postagem) => (
              <CardPostagem
                key={postagem.id}
                postagem={postagem}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default ListaPostagens