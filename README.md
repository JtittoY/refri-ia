# Recetas Refri-IA

**Recetas Refri-IA** es una aplicación web inteligente diseñada para ayudarte a cocinar con lo que ya tienes en casa. Utilizando la potencia de la inteligencia artificial de **Google Gemini**, la aplicación genera recetas creativas, detalladas y deliciosas basadas únicamente en los ingredientes que el usuario proporcione.

## Características

- **Generación con IA:** Utiliza el modelo `gemini-3-flash-preview` para crear recetas únicas.
- **Personalización:** Recetas adaptadas estrictamente a tus ingredientes disponibles.
- **Detalles Completos:** Incluye título del plato, lista de ingredientes con cantidades, pasos de preparación numerados, tiempo estimado y nivel de dificultad.
- **Diseño Responsivo:** Interfaz moderna y minimalista que funciona perfectamente en móviles y computadoras.
- **Respuestas Rápidas:** Optimizado para ofrecer una experiencia fluida.

## Tecnologías Utilizadas

- **Backend:** [Flask](https://flask.palletsprojects.com/) (Python)
- **IA:** [Google Generative AI (Gemini)](https://aistudio.google.com/)
- **Frontend:** HTML5, CSS3 (Vanilla), JavaScript
- **Variables de Entorno:** `python-dotenv`

## Instalación y Configuración

Sigue estos pasos para ejecutar el proyecto localmente:

### 1. Clonar el repositorio
```bash
git clone https://github.com/TittoCode/refri-ia.git
cd refri-ia
```

### 2. Crear un entorno virtual (opcional pero recomendado)
```bash
python -m venv venv
# Activar en Windows:
venv\Scripts\activate
# Activar en macOS/Linux:
source venv/bin/activate
```

### 3. Instalar dependencias
```bash
pip install -r requirements.txt
```

### 4. Configurar variables de entorno
Crea un archivo `.env` en la raíz del proyecto basado en `.env.example`:
```bash
cp .env.example .env
```
Luego, edita el archivo `.env` y coloca tu **API Key de Google Gemini**. Puedes obtener una gratis en [Google AI Studio](https://aistudio.google.com/app/apikey).

### 5. Ejecutar la aplicación
```bash
python app.py
```
La aplicación estará disponible en `http://127.0.0.1:5000`.

## Uso

1. Ingresa los ingredientes que tienes en tu refrigerador (ej: "pollo, tomate, cebolla, ajo").
2. Haz clic en **"¡Cocinar con IA!"**.
3. ¡Listo! Recibirás una receta completa generada al instante.