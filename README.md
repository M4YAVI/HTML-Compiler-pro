# HTML Compiler Pro

A powerful, modern desktop application for real-time HTML, CSS, and JavaScript editing with live preview. Built with Electron, Next.js, and Tailwind CSS.

![App Icon](electron/icon.png)

## Features

- **Live Preview**: See your changes instantly as you type.
- **Multi-Language Support**: Dedicated tabs for HTML, CSS, and JavaScript.
- **Tailwind CSS Ready**: Built-in support for Tailwind CSS utility classes.
- **Templates**: Jumpstart your projects with pre-built templates (Landing Page, Dashboard, etc.).
- **Device Simulation**: Preview your work on Mobile, Tablet, and Desktop viewports.
- **Export**: Export your work as a single, self-contained HTML file.
- **Developer Console**: Integrated console for debugging JavaScript.

## Installation

1.  **Clone the repository**:
    ```bash
    git clone <your-repo-url>
    cd desktop-html-runner
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

## Development

To run the application in development mode:

```bash
npm run electron
```

This will launch the Electron application window.

## Building for Production

To create a distributable version of the application (executable):

```bash
npm run dist
```

The output files will be located in the `dist` directory.
- **Unpacked Executable**: `dist/win-unpacked/HTML Compiler Pro.exe`
- **Installer**: (If configured) `dist/HTML Compiler Pro Setup.exe`

## Project Structure

- `electron/`: Main Electron process files (`main.js`, `preload.js`, `renderer.js`) and the main `index.html`.
- `public/`: Static assets.
- `package.json`: Project configuration and scripts.

## Technologies

- **Electron**: Desktop application framework.
- **Tailwind CSS**: Utility-first CSS framework for styling.
- **Font Awesome**: Icons.
- **Google Fonts**: Typography (Inter, JetBrains Mono).

## License

[MIT](LICENSE)
