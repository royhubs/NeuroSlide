# NeuroSlide AI

![image](./images/en.png)
**NeuroSlide AI** is a high-end web application that leverages Google's Gemini 2.5 Flash Image model to transform standard PDF documents into pristine, editable PowerPoint presentations. 

It automatically extracts slides from a PDF, uses computer vision and generative AI to remove text while reconstructing the background, and exports the result as a native `.pptx` file.

## ✨ Features

- **PDF to Image Conversion**: High-fidelity rendering of PDF pages using `pdfjs-dist`.
- **AI-Powered Cleaning**: Uses `gemini-2.5-flash-image` to intelligently remove text overlays and reconstruct the underlying background art/gradient.
- **Customizable Prompts**: 
  - Global prompt configuration for the entire batch.
  - Per-slide "Redraw" capability to refine specific images (e.g., "Remove text but keep the logo").
- **Smart Queue System**: Sequential processing to manage API rate limits and ensure high-quality output.
- **PowerPoint Export**: Generates native `.pptx` files with images set as full-slide backgrounds using `pptxgenjs`.
- **Modern UI/UX**:
  - Sleek, dark-mode capability (Tailwind CSS).
  - Bilingual support (English / Chinese).
  - Responsive layout with real-time status indicators.

## 🚀 Getting Started

### Prerequisites

- **Node.js**: Ensure you have Node.js installed.
- **Gemini API Key**: You need a valid API Key from [Google AI Studio](https://aistudio.google.com/).

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/neuroslide-ai.git
   cd neuroslide-ai
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure Environment**
   Create a `.env` file in the root directory and add your Google Gemini API Key:
   ```env
   API_KEY=your_google_api_key_here
   ```
   *Note: This project uses `process.env.API_KEY` for client-side usage. In a production build, ensure your API key is secured or proxied.*

4. **Run the Application**
   ```bash
   npm start
   # or
   npm run dev
   ```

## 🛠 Tech Stack

- **Frontend Framework**: React 19, TypeScript
- **Styling**: Tailwind CSS
- **AI Integration**: Google GenAI SDK (`@google/genai`)
- **PDF Processing**: PDF.js (`pdfjs-dist`)
- **PPT Generation**: PptxGenJS
- **Icons**: FontAwesome

## 📖 Usage Guide

1. **Upload**: Click the PDF icon on the home screen to select your source file.
2. **Configure**: The default prompt is set to erase text. You can modify this in the input bar (e.g., "Remove text, enhance colors").
3. **Process**: Click the magic wand button to start. The app will process slides sequentially.
4. **Review & Refine**: 
   - View the "Original" vs "Processed" slides side-by-side.
   - If a slide isn't perfect, click the **Paintbrush** icon on that row.
   - Select the source image (Original or previously Processed) and enter a specific instruction to redraw it.
5. **Export**: Once satisfied, click **Download PPTX** to save your presentation.

## 📄 License

This project is open-source and available under the MIT License.
