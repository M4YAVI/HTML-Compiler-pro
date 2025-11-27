const { app, BrowserWindow, ipcMain, dialog, Menu } = require("electron")
const path = require("path")
const fs = require("fs")

let mainWindow
let currentFilePath = null

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 1000,
    minHeight: 700,
    frame: false,
    titleBarStyle: "hidden",
    backgroundColor: "#0a0a0f",
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, "preload.js"),
      webviewTag: true,
    },
    icon: path.join(__dirname, "icon.png"),
  })

  mainWindow.loadFile(path.join(__dirname, "index.html"))

  // Remove default menu
  Menu.setApplicationMenu(null)
}

app.whenReady().then(createWindow)

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit()
  }
})

app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow()
  }
})

// IPC Handlers
ipcMain.handle("minimize-window", () => {
  mainWindow.minimize()
})

ipcMain.handle("maximize-window", () => {
  if (mainWindow.isMaximized()) {
    mainWindow.unmaximize()
  } else {
    mainWindow.maximize()
  }
})

ipcMain.handle("close-window", () => {
  mainWindow.close()
})

ipcMain.handle("open-file", async () => {
  const result = await dialog.showOpenDialog(mainWindow, {
    properties: ["openFile"],
    filters: [
      { name: "HTML Files", extensions: ["html", "htm"] },
      { name: "All Files", extensions: ["*"] },
    ],
  })

  if (!result.canceled && result.filePaths.length > 0) {
    const filePath = result.filePaths[0]
    const content = fs.readFileSync(filePath, "utf-8")
    currentFilePath = filePath
    return { filePath, content, fileName: path.basename(filePath) }
  }
  return null
})

ipcMain.handle("save-file", async (event, { content, saveAs }) => {
  let filePath = currentFilePath

  if (!filePath || saveAs) {
    const result = await dialog.showSaveDialog(mainWindow, {
      defaultPath: currentFilePath || "untitled.html",
      filters: [{ name: "HTML Files", extensions: ["html", "htm"] }],
    })

    if (result.canceled) return null
    filePath = result.filePath
  }

  fs.writeFileSync(filePath, content, "utf-8")
  currentFilePath = filePath
  return { filePath, fileName: path.basename(filePath) }
})

ipcMain.handle("new-file", () => {
  currentFilePath = null
  return true
})

ipcMain.handle("export-html", async (event, content) => {
  const result = await dialog.showSaveDialog(mainWindow, {
    defaultPath: "exported.html",
    filters: [{ name: "HTML Files", extensions: ["html"] }],
  })

  if (!result.canceled) {
    // Create self-contained HTML with Tailwind CDN
    const exportedContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Exported HTML</title>
  <script src="https://cdn.tailwindcss.com"></script>
</head>
<body>
${content}
</body>
</html>`

    fs.writeFileSync(result.filePath, exportedContent, "utf-8")
    return result.filePath
  }
  return null
})
