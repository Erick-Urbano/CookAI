# Chef AI

Agente inteligente de asistencia culinaria desarrollado con React, FastAPI y Groq.

## Características

- Generación inteligente de recetas
- Recomendación basada en ingredientes
- Restricciones alimenticias
- Cálculo nutricional
- Arquitectura frontend/backend desacoplada

## Tecnologías

### Frontend
- React
- Vite
- TailwindCSS

### Backend
- FastAPI
- Groq API

## Ejecución

### Backend

```bash
cd backend

python -m venv venv

venv\\Scripts\\activate

pip install -r requirements.txt

uvicorn main:app --reload