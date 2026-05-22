from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from groq import Groq
import os
from dotenv import load_dotenv

from tools import (
    calcular_nutricion,
    buscar_recetas_spoonacular
)

load_dotenv()

app = FastAPI()

# MEMORIA CONVERSACIONAL
memoria_conversacion = []

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

client = Groq(
    api_key=os.getenv("GROQ_API_KEY")
)


class Consulta(BaseModel):
    ingredientes: str
    tipo_comida: str | None = None
    restricciones: str | None = None


@app.get("/")
def home():
    return {
        "message": "Chef AI API funcionando"
    }


@app.post("/receta")
def generar_receta(data: Consulta):

    ingredientes_lista = data.ingredientes.split(",")

    # TOOL LOCAL
    info_nutricional = calcular_nutricion(
        ingredientes_lista
    )

    # TOOL EXTERNA
    recetas_externas = buscar_recetas_spoonacular(
        ingredientes_lista
    )

    prompt = f"""
    Eres un chef profesional.

    El usuario tiene estos ingredientes:
    {data.ingredientes}

    Tipo de comida deseada:
    {data.tipo_comida or 'cualquiera'}

    Restricciones alimenticias:
    {data.restricciones or 'ninguna'}

    Información nutricional aproximada:

    Calorías totales:
    {info_nutricional['total_calorias']}

    Proteína total:
    {info_nutricional['total_proteina']} gramos

    Recetas encontradas desde API externa:

    {recetas_externas}

    Tu tarea:

    1. Recomendar máximo 2 recetas
    2. Explicar por qué son buenas opciones
    3. Dar pasos simples y claros
    4. Indicar tiempo aproximado
    5. Indicar dificultad
    6. Mencionar ingredientes faltantes si hacen falta
    7. Considerar el valor nutricional en las recomendaciones
    8. Utilizar las recetas externas como referencia
    9. Mantener continuidad conversacional
    10. Recordar preferencias del usuario

    Responde en español.
    """

    # GUARDAR MENSAJE DEL USUARIO
    memoria_conversacion.append({
        "role": "user",
        "content": prompt
    })

    response = client.chat.completions.create(
        model="llama-3.1-8b-instant",
        messages=[
            {
                "role": "system",
                "content": """
                Eres un chef experto en cocina casera.

                Debes:
                - Mantener memoria conversacional
                - Recordar preferencias del usuario
                - Dar recomendaciones personalizadas
                - Utilizar información nutricional
                - Usar recetas externas como referencia
                """
            }
        ] + memoria_conversacion,
        temperature=0.7,
        max_tokens=1200,
    )

    respuesta_ia = response.choices[0].message.content

    # GUARDAR RESPUESTA IA
    memoria_conversacion.append({
        "role": "assistant",
        "content": respuesta_ia
    })

    return {
        "respuesta": respuesta_ia
    }