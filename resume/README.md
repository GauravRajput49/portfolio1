# Resume

`resume.html` is the source of `src/assets/resume.pdf`, the file behind the site's **Download CV** button.

To update it:

1. Edit `resume/resume.html`.
2. Regenerate the PDF with headless Chrome, from the repo root:

   ```bash
   chrome --headless --no-pdf-header-footer --print-to-pdf=src/assets/resume.pdf resume/resume.html
   ```

   On Windows, use the full path, e.g. `"C:\Program Files\Google\Chrome\Application\chrome.exe"`.
3. Open the PDF and check it still fits on one page, then commit both files.
