import {
  createContext,
  useState,
  type ReactNode,
} from "react"

import type UsuarioLogin from "../models/UsuarioLogin"
import { login } from "../services/Service"

interface AuthContextProps {
  usuario: UsuarioLogin
  handleLogin: (usuarioLogin: UsuarioLogin) => Promise<void>
  handleLogout: () => void
  isLoading: boolean
}

interface AuthProviderProps {
  children: ReactNode
}

export const AuthContext = createContext({} as AuthContextProps)

export function AuthProvider({ children }: AuthProviderProps) {
  const [usuario, setUsuario] = useState<UsuarioLogin>({
    id: 0,
    nome: "",
    usuario: "",
    senha: "",
    foto: "",
    token: "",
  })

  const [isLoading, setIsLoading] = useState<boolean>(false)

  async function handleLogin(usuarioLogin: UsuarioLogin) {
    setIsLoading(true)

    try {
      await login(
        "/usuarios/logar",
        usuarioLogin,
        setUsuario,
      )

      alert("Usuário logado com sucesso!")
    } catch (erro) {
      console.error(erro)
      alert("Usuário ou senha inválidos!")
    }

    setIsLoading(false)
  }

  function handleLogout() {
    setUsuario({
      id: 0,
      nome: "",
      usuario: "",
      senha: "",
      foto: "",
      token: "",
    })
  }

  return (
    <AuthContext.Provider
      value={{
        usuario,
        handleLogin,
        handleLogout,
        isLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}