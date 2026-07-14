import { Link } from "react-router-dom"

function Login() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 min-h-screen">
      <div
        className="
          hidden lg:block
          bg-[url('https://i.imgur.com/ZZFAmzo.jpg')]
          bg-no-repeat
          bg-cover
          bg-center
        "
      ></div>

      <div className="flex flex-col justify-center items-center gap-4 py-8">
        <h2 className="text-slate-900 text-5xl font-bold">
          Entrar
        </h2>

        <form className="flex flex-col gap-3 w-2/3">
          <div className="flex flex-col">
            <label htmlFor="usuario" className="text-lg">
              Usuário
            </label>

            <input
              type="email"
              id="usuario"
              name="usuario"
              placeholder="Usuário"
              className="border-2 border-slate-700 rounded p-2"
            />
          </div>

          <div className="flex flex-col">
            <label htmlFor="senha" className="text-lg">
              Senha
            </label>

            <input
              type="password"
              id="senha"
              name="senha"
              placeholder="Senha"
              className="border-2 border-slate-700 rounded p-2"
            />
          </div>

          <button
            type="submit"
            className="
              rounded
              text-white
              bg-indigo-400
              hover:bg-indigo-900
              py-2
              mt-4
            "
          >
            Entrar
          </button>
        </form>

        <div className="flex justify-center items-center gap-2 w-2/3">
          <div className="border-b border-slate-500 w-full"></div>
          <span className="text-slate-500">ou</span>
          <div className="border-b border-slate-500 w-full"></div>
        </div>

        <p>
          Ainda não tem uma conta?{" "}
          <Link
            to="/cadastro"
            className="text-indigo-900 font-bold hover:underline"
          >
            Cadastre-se
          </Link>
        </p>
      </div>
    </div>
  )
}

export default Login