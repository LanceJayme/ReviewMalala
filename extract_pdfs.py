#!/usr/bin/env python3
"""
Extract text from Knowledge Check PDFs
Run this script to extract all questions from your PDF files
"""

import os
from pathlib import Path

# Try pdfplumber first, fall back to PyPDF2
try:
    import pdfplumber
    use_pdfplumber = True
except ImportError:
    try:
        from PyPDF2 import PdfReader
        use_pdfplumber = False
    except ImportError:
        print("Please install pdfplumber or PyPDF2:")
        print("pip install pdfplumber")
        print("or")
        print("pip install PyPDF2")
        exit(1)

pdf_dir = Path(__file__).parent / "Questions and Hands-on"
pdf_files = sorted(pdf_dir.glob("*Knowledge Check*.pdf"))

if not pdf_files:
    print(f"No PDF files found in {pdf_dir}")
    exit(1)

for pdf_file in pdf_files:
    print(f"\n{'='*80}")
    print(f"FILE: {pdf_file.name}")
    print('='*80)
    
    try:
        if use_pdfplumber:
            with pdfplumber.open(pdf_file) as pdf:
                for i, page in enumerate(pdf.pages, 1):
                    text = page.extract_text()
                    if text:
                        print(f"\n--- PAGE {i} ---")
                        print(text)
        else:
            with open(pdf_file, 'rb') as f:
                reader = PdfReader(f)
                for i, page in enumerate(reader.pages, 1):
                    text = page.extract_text()
                    if text:
                        print(f"\n--- PAGE {i} ---")
                        print(text)
    except Exception as e:
        print(f"Error reading {pdf_file.name}: {e}")

print(f"\n{'='*80}")
print("EXTRACTION COMPLETE")
print("Copy the output above and share it with the assistant to add to your reviewer")
print('='*80)
