import { useState } from 'react'
import axios from 'axios'

function App() {

  const [ingredientes, setIngredientes] = useState('')
  const [tipoComida, setTipoComida] = useState('')
  const [restricciones, setRestricciones] = useState('')
  const [respuesta, setRespuesta] = useState('')
  const [loading, setLoading] = useState(false)

  const generarReceta = async () => {

    if (!ingredientes.trim()) {
      alert('Ingresa ingredientes')
      return
    }

    try {

      setLoading(true)
      setRespuesta('')

      const response = await axios.post(
        'http://127.0.0.1:8000/receta',
        {
          ingredientes,
          tipo_comida: tipoComida,
          restricciones,
        }
      )

      setRespuesta(response.data.respuesta)

    } catch (error) {

      console.error(error)
      setRespuesta('Error al generar recetas')

    } finally {

      setLoading(false)

    }
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">

      <div className="max-w-4xl mx-auto">

        <h1 className="text-4xl font-bold mb-2">
          Chef AI
        </h1>

        <p className="text-slate-400 mb-8">
          Recomendador inteligente de recetas
        </p>

        <div className="bg-slate-800 rounded-2xl p-6 shadow-lg">

          <div className="mb-4">

            <label className="block mb-2 text-sm font-medium">
              Ingredientes
            </label>

            <textarea
              value={ingredientes}
              onChange={(e) => setIngredientes(e.target.value)}
              placeholder="Ejemplo: huevo, arroz, tomate, pollo"
              className="w-full p-4 rounded-xl bg-slate-700 border border-slate-600 outline-none"
              rows="4"
            />

          </div>

          <div className="grid md:grid-cols-2 gap-4 mb-6">

            <div>

              <label className="block mb-2 text-sm font-medium">
                Tipo de comida
              </label>

              <input
                type="text"
                value={tipoComida}
                onChange={(e) => setTipoComida(e.target.value)}
                placeholder="fitness, italiana, rápida..."
                className="w-full p-3 rounded-xl bg-slate-700 border border-slate-600 outline-none"
              />

            </div>

            <div>

              <label className="block mb-2 text-sm font-medium">
                Restricciones
              </label>

              <input
                type="text"
                value={restricciones}
                onChange={(e) => setRestricciones(e.target.value)}
                placeholder="sin gluten, vegetariana..."
                className="w-full p-3 rounded-xl bg-slate-700 border border-slate-600 outline-none"
              />

            </div>

          </div>

          <button
            onClick={generarReceta}
            disabled={loading}
            className="w-full bg-white text-black py-3 rounded-xl font-semibold hover:opacity-90 transition"
          >
            {loading ? 'Generando...' : 'Generar recetas'}
          </button>

        </div>

        {respuesta && (
          <div className="mt-8 bg-slate-800 rounded-2xl p-6 whitespace-pre-wrap leading-7">
            {respuesta}
          </div>
        )}

      </div>

    </div>
  )
}

export default App