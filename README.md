# Profile Upload UI Upgrade

Runnable HTML/CSS/JavaScript recreation of the uploaded 11.9-second video.

## Video-matched layout
- Heading: PROFILE UPLOAD UI UPGRADE — HTML | CSS | JS
- Basic Upload UI card: Upload Profile Photo, circular profile preview, Upload and Cancel buttons
- Premium Upload UI card: title and subtitle, circular avatar with animated blue progress ring, file details row, Select Image and Cancel buttons
- File hint: JPG, PNG, WEBP up to 5MB
- Code preview panels include the visible `.progress-ring`, `.progress-svg`, `.image-box`, `.progress-badge`, `.upload-card` and progress ring CSS concepts

## Functionality
- Select an image using the file picker.
- Live local preview updates in both cards independently.
- Accepts JPG/JPEG, PNG and WEBP files up to 5MB.
- Premium card shows selected filename, size, format and 100% preview-ready ring.
- Cancel resets the preview and file information.
- No image is sent to a server; this is a front-end upload UI demo.

## Run
Open `index.html`, or run:

```bash
python3 -m http.server 8000
```

Visit http://localhost:8000

## Source fidelity
The visible code excerpt for the progress ring and upload card has been transcribed as shown where legible. The remaining original code is too small to read completely in the recording, so the rest of the page and client-side file handling are reconstructed as a complete runnable implementation.
