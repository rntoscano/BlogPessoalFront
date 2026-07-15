import ListaPostagens from "../../components/postagem/listapostagens/ListaPostagens"
import ModalPostagem from "../../components/postagem/modalpostagem/ModalPostagem"

function Home() {
  return (
    <>
      <div className="flex justify-center bg-indigo-900">
        <div className="container grid grid-cols-1 text-white lg:grid-cols-2">
          <div className="flex flex-col items-center justify-center gap-4 py-8">
            <h2 className="text-center text-5xl font-bold">
              Seja Bem Vinde!
            </h2>

            <p className="text-center text-xl">
              Expresse aqui seus pensamentos e opiniões
            </p>

            <div className="flex justify-around gap-4">
              <ModalPostagem />
            </div>
          </div>

          <div className="flex justify-center">
            <img
              src="https://i.imgur.com/fyfri1v.png"
              alt="Imagem da página Home"
              className="w-2/3"
            />
          </div>
        </div>
      </div>

      <ListaPostagens />
    </>
  )
}

export default Home