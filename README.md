# PDF Classifier Frontend (React.js)

This is the frontend implementation for the PDF Classifier technical task using React.js.

## Feature

- Ingests PDFs singular or multiple
- Does basic classification (keywords/rules are used, ML not needed).
- Extract just a few fields (regex and word association using normalisation, not fancy AI).
- Store in a simple SQLite DB.
- Exposes via FastAPI with 3 endpoints (/upload, /list, /download)

React UI → two pages showing upload block and list page (switchable using a togle button).


## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/bruteforce55/pdf-classifier-client.git
```
### 2. Move to the project directory
```bash
cd pdf-classifier-client
```
### 3. Install dependencies
```bash
npm install
```
### 4. Run the development server
```bash
npm run dev
```

The app will be available at http://localhost:3000.
