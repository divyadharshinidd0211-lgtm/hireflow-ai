
from pypdf import PdfReader


def extract_resume_text(pdf_path):
    """
    Extract readable text from a PDF resume.
    """

    try:
        reader = PdfReader(pdf_path)

        extracted_text = ""

        for page_number, page in enumerate(reader.pages, start=1):
            page_text = page.extract_text() or ""

            extracted_text += f"\n--- Page {page_number} ---\n"
            extracted_text += page_text

        if not extracted_text.strip():
            return {
                "success": False,
                "text": "",
                "message": "No readable text found in this PDF."
            }

        return {
            "success": True,
            "text": extracted_text,
            "message": "Resume text extracted successfully."
        }

    except Exception as error:
        return {
            "success": False,
            "text": "",
            "message": str(error)
        }
