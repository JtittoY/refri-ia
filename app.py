import os
import sys
import json
import re
from flask import Flask, render_template, request, jsonify
from dotenv import load_dotenv
import google.generativeai as genai

load_dotenv()

app = Flask(__name__)

API_KEY = os.getenv("GOOGLE_API_KEY")

if not API_KEY:
    sys.exit("ERROR: La variable GOOGLE_API_KEY no está definida en el archivo .env")

genai.configure(api_key=API_KEY)
model = genai.GenerativeModel("gemini-3-flash-preview")

def obtener_receta_ia(ingredientes_usuario: str) -> dict:
    """
    Recibe una cadena de ingredientes y devuelve una receta
    generada por Google Gemini en formato JSON estructurado.
    """

    prompt = f"""
Eres un chef experto y asistente culinario. Tu tarea es generar una receta creativa y deliciosa
basándote ÚNICAMENTE en los ingredientes que el usuario tiene disponibles.

INGREDIENTES DISPONIBLES: {ingredientes_usuario}

Responde EXCLUSIVAMENTE con un objeto JSON puro y válido, sin markdown, sin bloques de código,
sin explicaciones adicionales. El JSON debe tener exactamente esta estructura:

{{
  "titulo_plato": "Nombre atractivo del plato",
  "lista_ingredientes": [
    "200g de pollo",
    "1 taza de arroz",
    "1 cebolla mediana picada"
  ],
  "pasos_preparacion": [
    "Paso 1: descripción clara del paso",
    "Paso 2: descripción clara del paso",
    "Paso 3: descripción clara del paso"
  ],
  "tiempo_estimado": "30 minutos",
  "nivel_dificultad": "Fácil"
}}

Reglas estrictas:
- Responde siempre en español.
- Solo devuelve JSON puro y válido, sin texto extra, sin triple comillas, sin markdown.
- El campo "nivel_dificultad" debe ser exactamente uno de: Fácil, Medio o Difícil.
- La "lista_ingredientes" debe incluir cantidades aproximadas.
- Los "pasos_preparacion" deben estar numerados dentro del texto del paso.
- Usa todos o la mayoría de los ingredientes proporcionados.
"""

    response = model.generate_content(prompt)
    texto_respuesta = response.text.strip()
    match = re.search(r"\{.*\}", texto_respuesta, re.DOTALL)
    if match:
        texto_respuesta = match.group(0)

    receta = json.loads(texto_respuesta)
    return receta


@app.route("/")
def index():
    return render_template("index.html")


@app.route("/generar_receta", methods=["POST"])
def generar_receta():
    datos = request.get_json()
    ingredientes_usuario = datos.get("ingredientes", "").strip()

    if not ingredientes_usuario:
        return jsonify({"error": "Por favor ingresa al menos un ingrediente."}), 400

    try:
        receta = obtener_receta_ia(ingredientes_usuario)
        return jsonify(receta)
    except json.JSONDecodeError:
        return jsonify({"error": "La IA no pudo generar una receta válida. Intenta de nuevo."}), 500
    except Exception as e:
        return jsonify({"error": f"Ocurrió un error inesperado: {str(e)}"}), 500


if __name__ == "__main__":
    app.run(debug=True)
