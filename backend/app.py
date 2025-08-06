from flask import Flask, request, jsonify
from flask_cors import CORS
import fitz  # PyMuPDF
from markdownify import markdownify as md
import os
import logging
import traceback

# Configure logging
logging.basicConfig(level=logging.INFO)

app = Flask(__name__)
CORS(app)

UPLOADS_DIR = 'uploads'

@app.route('/')
def index():
    return "Backend server is running!"

@app.route('/convert', methods=['POST'])
def convert_pdf():
    app.logger.info('Received request to /convert')
    if 'file' not in request.files:
        app.logger.error('No file part in request')
        return jsonify({'error': 'No file part'}), 400

    file = request.files['file']
    if file.filename == '':
        app.logger.error('No selected file')
        return jsonify({'error': 'No selected file'}), 400

    if file and file.filename.endswith('.pdf'):
        if not os.path.exists(UPLOADS_DIR):
            os.makedirs(UPLOADS_DIR)
        
        pdf_path = os.path.join(UPLOADS_DIR, file.filename)
        app.logger.info(f'Saving uploaded file to: {pdf_path}')
        file.save(pdf_path)

        try:
            doc = fitz.open(pdf_path)
            html_content = ""
            for page in doc:
                html_content += page.get_text("html")
            doc.close()

            # Convert HTML to Markdown
            markdown_content = md(html_content)
            
            app.logger.info('Successfully converted PDF to Markdown.')
            return jsonify({'markdown': markdown_content})

        except Exception as e:
            error_trace = traceback.format_exc()
            app.logger.error(f"An unexpected error occurred: {e}")
            app.logger.error(f"Traceback: {error_trace}")
            return jsonify({'error': 'An unexpected server error occurred.', 'details': error_trace}), 500
        finally:
            # Clean up the created file
            if os.path.exists(pdf_path):
                os.remove(pdf_path)
            app.logger.info('Cleaned up temporary files.')
    else:
        app.logger.error(f"Invalid file type received: {file.filename}")
        return jsonify({'error': 'Invalid file type, please upload a PDF.'}), 400

if __name__ == '__main__':
    app.run(debug=True, port=5001)
