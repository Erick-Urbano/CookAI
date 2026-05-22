import { useState } from "react"
import axios from "axios"

function App() {

  const [ingredientes, setIngredientes] = useState("")
  const [tipoComida, setTipoComida] = useState("")
  const [restricciones, setRestricciones] = useState("")

  const [mensajes, setMensajes] = useState([])

  const [loading, setLoading] = useState(false)

  const generarReceta = async () => {

    if (!ingredientes.trim()) {
      return
    }

    try {

      setLoading(true)

      const mensajeUsuario = {
        role: "user",
        content: ingredientes
      }

      setMensajes(prev => [
        ...prev,
        mensajeUsuario
      ])

      const response = await axios.post(
        "http://127.0.0.1:8000/receta",
        {
          ingredientes,
          tipo_comida: tipoComida,
          restricciones,
        }
      )

      const mensajeIA = {
        role: "assistant",
        content: response.data.respuesta
      }

      setMensajes(prev => [
        ...prev,
        mensajeIA
      ])

      setIngredientes("")

    } catch (error) {

      console.error(error)

      setMensajes(prev => [
        ...prev,
        {
          role: "assistant",
          content: "Ocurrió un error generando la respuesta."
        }
      ])

    } finally {

      setLoading(false)

    }
  }

  return (

    <div className="min-h-screen bg-zinc-950 text-white">

      <div className="max-w-7xl mx-auto h-screen flex">

        {/* SIDEBAR */}

        <div className="w-[350px] border-r border-zinc-800 bg-zinc-900 p-6 flex flex-col">

          <div className="mb-10">

            <h1 className="text-4xl font-bold mb-2">
              Chef AI
            </h1>

            <p className="text-zinc-400">
              Agente inteligente culinario
            </p>

          </div>

          <div className="space-y-5">

            <div>

              <label className="block mb-2 text-sm text-zinc-400">
                Tipo de comida
              </label>

              <input
                type="text"
                value={tipoComida}
                onChange={(e) => setTipoComida(e.target.value)}
                placeholder="fitness, saludable..."
                className="w-full bg-zinc-800 border border-zinc-700 rounded-2xl p-4 outline-none focus:border-green-500 transition"
              />

            </div>

            <div>

              <label className="block mb-2 text-sm text-zinc-400">
                Restricciones
              </label>

              <input
                type="text"
                value={restricciones}
                onChange={(e) => setRestricciones(e.target.value)}
                placeholder="sin gluten..."
                className="w-full bg-zinc-800 border border-zinc-700 rounded-2xl p-4 outline-none focus:border-green-500 transition"
              />

            </div>

          </div>

          <div className="mt-auto text-sm text-zinc-500">
            Powered by Groq + Spoonacular + Erickdev
          </div>

        </div>

        {/* CHAT */}

        <div className="flex-1 flex flex-col">

          {/* HEADER */}

          <div className="border-b border-zinc-800 p-6 bg-zinc-950">

            <div className="flex items-center justify-between">

              <div>

                <h2 className="text-2xl font-semibold">
                  Conversación
                </h2>

                <p className="text-zinc-400 text-sm">
                  Tu chef de confianza
                </p>

              </div>

              <div className="bg-zinc-900 border border-zinc-800 px-4 py-2 rounded-full text-sm text-zinc-400">
                Llama 3.1
              </div>

            </div>

          </div>

          {/* MENSAJES */}

          <div className="flex-1 overflow-y-auto p-8 space-y-6">

            {
              mensajes.length === 0 && (

                <div className="h-full flex items-center justify-center text-zinc-500 text-lg">
                  Inicia una conversación con Chef AI
                </div>

              )
            }

            {
              mensajes.map((msg, index) => (

                <div
                  key={index}
                  className={`flex ${
                    msg.role === "user"
                      ? "justify-end"
                      : "justify-start"
                  }`}
                >

                  <div
                    className={`
                      max-w-3xl rounded-3xl px-6 py-5 whitespace-pre-wrap leading-8
                      ${
                        msg.role === "user"
                          ? "bg-green-500 text-black"
                          : "bg-zinc-900 border border-zinc-800 text-zinc-200"
                      }
                    `}
                  >

                    {msg.content}

                  </div>

                </div>

              ))
            }

            {
              loading && (

                <div className="flex justify-start">

                  <div className="bg-zinc-900 border border-zinc-800 rounded-3xl px-6 py-5 text-zinc-400 animate-pulse">
                    Generando respuesta...
                  </div>

                </div>

              )
            }

          </div>

          {/* INPUT */}

          <div className="border-t border-zinc-800 p-6 bg-zinc-950">

            <div className="flex gap-4">

              <textarea
                value={ingredientes}
                onChange={(e) => setIngredientes(e.target.value)}
                placeholder="Escribe ingredientes o habla con Chef AI..."
                className="flex-1 bg-zinc-900 border border-zinc-800 rounded-2xl p-4 outline-none resize-none h-24 focus:border-green-500 transition"
              />

              <button
                onClick={generarReceta}
                disabled={loading}
                className="bg-green-500 hover:bg-green-600 transition px-8 rounded-2xl font-semibold text-black"
              >
                Enviar
              </button>

            </div>

          </div>

        </div>

      </div>

    </div>

  )
}

export default App