const { app, BrowserWindow, Menu, ipcMain } = require('electron');
const path = require('path');

function createWindow() {
  Menu.setApplicationMenu(null);
  const win = new BrowserWindow({
    width: 1280, height: 800, minWidth: 900, minHeight: 600,
    title: 'Slots: The Game',
    backgroundColor: '#140c28',
    autoHideMenuBar: true,
    webPreferences: { contextIsolation: true, preload: path.join(__dirname, 'preload.js') }
  });
  win.maximize(); // okno maksymalne - pasek zadan zostaje widoczny
  win.loadFile('index.html');
  win.webContents.on('before-input-event', (e, input) => {
    if (input.type !== 'keyDown' || input.key !== 'F11') return;
    e.preventDefault();
    if (input.shift) {            // Shift+F11 = prawdziwy pelny ekran (chowa pasek zadan)
      win.setFullScreen(!win.isFullScreen());
    } else {                      // F11 = maksymalizuj / przywroc, pasek zadan widoczny
      if (win.isFullScreen()) win.setFullScreen(false);
      win.isMaximized() ? win.unmaximize() : win.maximize();
    }
  });
}

app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');
ipcMain.on('quit-game', () => app.quit());
app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());
