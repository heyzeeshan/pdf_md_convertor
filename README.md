# PDF to Markdown Converter

A sleek and modern web application that converts PDF files into clean, editable Markdown. This tool features a side-by-side interface for a seamless workflow: simply upload or drag-and-drop your PDF on the left, and watch as the converted Markdown appears on the right.

## Features

-   **High-Quality Conversion:** Leverages a powerful Python backend to accurately extract text and structure from PDFs.
-   **Drag & Drop Upload:** A modern, intuitive interface for uploading files.
-   **Automatic Conversion:** The conversion process starts instantly once a file is selected.
-   **Live Preview:** See the generated Markdown in real-time as the conversion completes.
-   **Downloadable Output:** Easily download the final result as a `.md` file.
-   **Dark & Light Mode:** A theme switcher for a comfortable viewing experience in any lighting condition.

## Tech Stack

-   **Frontend:** React.js
-   **Backend:** Python with Flask
-   **PDF Processing:** PyMuPDF
-   **Styling:** Modern CSS with theme support

## Getting Started

### Prerequisites

-   Node.js and npm
-   Python and pip

### Installation & Setup

1.  **Clone the repository:**
    ```sh
    git clone https://github.com/your-username/pdf-md-converter.git
    cd pdf-md-converter
    ```

2.  **Set up the Frontend:**
    ```sh
    # Install dependencies
    npm install

    # Start the development server
    npm start
    ```

3.  **Set up the Backend:**
    ```sh
    # Navigate to the backend directory
    cd backend

    # Install Python dependencies
    pip install -r requirements.txt

    # Start the Flask server
    python app.py
    ```

The application will now be running at `http://localhost:3000`, with the backend server at `http://localhost:5001`.