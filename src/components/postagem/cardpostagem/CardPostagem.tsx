import { Link } from "react-router-dom"

import type Postagem from "../../../models/Postagem"

interface CardPostagemProps {
  postagem: Postagem
}

function CardPostagem({ postagem }: CardPostagemProps) {
  function formatarData(data: string) {
    if (!data) {
      return ""
    }

    return new Intl.DateTimeFormat("pt-BR", {
      dateStyle: "full",
      timeStyle: "medium",
    }).format(new Date(data))
  }

  return (
    <div className="flex flex-col justify-between overflow-hidden rounded border border-slate-900">
      <div>
        <div className="flex w-full items-center gap-4 bg-indigo-400 px-4 py-2">
          <img
            src={
              postagem.usuario?.foto ||
              "https://i.imgur.com/pK6vSCy.png"
            }
            className="h-12 w-12 rounded-full object-cover"
            alt={`Foto de ${postagem.usuario?.nome || "usuário"}`}
          />

          <h3 className="text-center text-lg font-bold uppercase">
            {postagem.usuario?.nome}
          </h3>
        </div>

        <div className="p-4">
          <h4 className="text-lg font-semibold uppercase">
            {postagem.titulo}
          </h4>

          <p className="my-2">{postagem.texto}</p>

          <p>
            <strong>Tema:</strong>{" "}
            {postagem.tema?.descricao}
          </p>

          <p>
            <strong>Data:</strong>{" "}
            {formatarData(postagem.data)}
          </p>
        </div>
      </div>

      <div className="flex">
        <Link
          to={`/editarpostagem/${postagem.id}`}
          className="flex w-full items-center justify-center bg-indigo-400 py-2 text-white hover:bg-indigo-800"
        >
          Editar
        </Link>

        <Link
          to={`/deletarpostagem/${postagem.id}`}
          className="flex w-full items-center justify-center bg-red-400 py-2 text-white hover:bg-red-700"
        >
          Deletar
        </Link>
      </div>
    </div>
  )
}

export default CardPostagem