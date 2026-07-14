function Cadastro() {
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

      <div className="flex flex-col justify-center items-center gap-8 py-8">
        <h2 className="text-slate-900 text-5xl font-bold">
          Cadastrar
        </h2>

        <form className="flex flex-col gap-3 w-2/3">
          <div className="flex flex-col">
            <label htmlFor="nome" className="text-lg">
              Nome
            </label>

            <input
              type="text"
              id="nome"
              name="nome"
              placeholder="Nome"
              className="border-2 border-slate-700 rounded p-2"
            />
          </div>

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
            <label htmlFor="foto" className="text-lg">
              Foto
            </label>

            <input
              type="text"
              id="foto"
              name="foto"
              placeholder="Link da foto"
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

          <div className="flex flex-col">
            <label htmlFor="confirmarSenha" className="text-lg">
              Confirmar senha
            </label>

            <input
              type="password"
              id="confirmarSenha"
              name="confirmarSenha"
              placeholder="Confirmar senha"
              className="border-2 border-slate-700 rounded p-2"
            />
          </div>

          <div className="flex gap-3 mt-4">
            <button
              type="button"
              className="
                rounded
                text-white
                bg-red-400
                hover:bg-red-700
                w-1/2
                py-2
              "
            >
              Cancelar
            </button>

            <button
              type="submit"
              className="
                rounded
                text-white
                bg-indigo-400
                hover:bg-indigo-900
                w-1/2
                py-2
              "
            >
              Cadastrar
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Cadastro