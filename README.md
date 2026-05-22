Chef AI

Agente inteligente de asistencia culinaria desarrollado con React, FastAPI y Groq.

##Tecnologías
Frontend
React
Vite
TailwindCSS
Axios

Backend
FastAPI
Python
Groq API
Llama 3.1 8B Instant

Clonar repositorio
git clone https://github.com/Erick-Urbano/CookAI.git

Entrar al backend
cd backend

Crear entorno virtual
py -m venv venv

Activar entorno virtual
.\venv\Scripts\Activate.ps1

Instalar dependencias
pip install -r requirements.txt

Crear archivo .env

GROQ_API_KEY=TU_API_KEY

Ejecutar backend
uvicorn main:app --reload

##Frontend

cd frontend

Instalar dependencias
npm install

Ejecutar frontend
npm run dev