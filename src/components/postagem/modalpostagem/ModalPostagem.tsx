import Popup from "reactjs-popup"
import "reactjs-popup/dist/index.css"

import FormPostagem from "../formpostagem/FormPostagem"

function ModalPostagem() {
  return (
    <Popup
      trigger={
        <button className="rounded bg-white px-4 py-2 font-bold text-indigo-900 hover:bg-indigo-200">
          Nova Postagem
        </button>
      }
      modal
      contentStyle={{
        borderRadius: "1rem",
        paddingBottom: "2rem",
        width: "90%",
        maxWidth: "700px",
      }}
    >
      <FormPostagem />
    </Popup>
  )
}

export default ModalPostagem