import { Link } from "react-router-dom"

function Navbar() {
  return (
    <div className="w-full bg-indigo-900 text-white flex justify-center py-4">
      <div className="container flex justify-between text-lg">
        <div className="mx-8">
          <Link to="/home" className="text-2xl font-bold">
            Blog Pessoal
          </Link>
        </div>

        <div className="flex gap-4 mx-8">
          <p>Postagens</p>
          <p>Temas</p>
          <p>Cadastrar tema</p>
          <p>Perfil</p>
          <p>Sair</p>
        </div>
      </div>
    </div>
  )
}

export default Navbar