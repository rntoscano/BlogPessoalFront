import { toast } from "react-toastify"

export function ToastAlerta(
  mensagem: string,
  tipo: "sucesso" | "erro" | "info",
) {
  switch (tipo) {
    case "sucesso":
      toast.success(mensagem, {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        theme: "colored",
      })
      break

    case "erro":
      toast.error(mensagem, {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        theme: "colored",
      })
      break

    case "info":
    default:
      toast.info(mensagem, {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        theme: "colored",
      })
      break
  }
}