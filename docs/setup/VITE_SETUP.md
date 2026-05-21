# Live Device Preview Setup with Vite

## Overview
To get real-time live preview on actual devices (phone, tablet), you need to set up a Vite dev server with network access and hot module replacement (HMR).

## Requirements
- Node.js 18+
- Vite 5+
- Device on same WiFi network OR USB debugging enabled

## Setup Steps

### 1. Initialize Vite Project
```bash
npm create vite@latest metallic-preview -- --template vanilla
cd metallic-preview
npm install
```

### 2. Configure Vite for Network Access
Edit `vite.config.js`:
```js
import { defineConfig } from 'vite'

export default defineConfig({
  server: {
    host: '0.0.0.0', // Allow external connections
    port: 3000,
    strictPort: true,
    hmr: {
      protocol: 'ws',
      host: 'localhost',
      port: 3000
    },
    watch: {
      usePolling: true, // Better for network drives
      interval: 100
    }
  }
})
```

### 3. Get Your Local IP
**macOS/Linux:**
```bash
ifconfig | grep "inet " | grep -v 127.0.0.1
```

**Windows:**
```bash
ipconfig
```

Look for your local network IP (usually `192.168.x.x` or `10.0.x.x`)

### 4. Start Dev Server
```bash
npm run dev -- --host
```

Output will show:
```
➜  Local:   http://localhost:3000/
➜  Network: http://192.168.1.100:3000/
```

### 5. Connect Your Device

**Option A: WiFi (Same Network)**
1. Connect phone/tablet to same WiFi
2. Open browser on device
3. Navigate to `http://192.168.1.100:3000`
4. Changes in code will hot-reload instantly

**Option B: USB Debugging + Port Forward**
1. Enable USB debugging on device
2. Connect via USB
3. Run: `adb reverse tcp:3000 tcp:3000`
4. Navigate to `http://localhost:3000` on device

### 6. Integration with Metallic Build

In your chat/build interface, when generating code:

1. **Write generated code to Vite project**
   ```js
   // In your Build chat handler
   const code = await generateCode(userInput);
   await fs.writeFile('./metallic-preview/src/App.jsx', code);
   // Vite HMR will auto-reload the device
   ```

2. **Use WebSocket for instant updates**
   ```js
   const ws = new WebSocket('ws://localhost:3001');

   // Send code updates from Build interface
   ws.send(JSON.stringify({
     type: 'code-update',
     file: 'src/App.jsx',
     content: generatedCode
   }));
   ```

3. **Backend file watcher**
   ```js
   // server.js
   import { watch } from 'chokidar';

   const watcher = watch('./metallic-preview/src/**/*', {
     persistent: true
   });

   watcher.on('change', (path) => {
     console.log(`File ${path} changed - HMR will update devices`);
   });
   ```

## Advanced: Remote Device Access via Tunnel

For devices not on same network, use ngrok or localtunnel:

```bash
# Install ngrok
npm install -g ngrok

# Expose Vite server
ngrok http 3000

# Use the ngrok URL on any device
# Example: https://abc123.ngrok.io
```

## QR Code for Quick Device Access

Generate QR code for easy phone access:

```js
import QRCode from 'qrcode';

const serverUrl = `http://${localIP}:3000`;
QRCode.toFile('server-qr.png', serverUrl);
console.log('Scan QR code to open on device');
```

## Performance Tips

1. **Enable Fast Refresh**: Preserves component state during HMR
2. **Optimize Network**: Use USB for zero-latency updates
3. **Lazy Load**: Split code to reduce reload time
4. **Cache Busting**: Use `?t=${Date.now()}` for guaranteed fresh content

## Troubleshooting

**Device can't connect:**
- Check firewall (allow port 3000)
- Verify same WiFi network
- Try USB debugging instead

**Slow updates:**
- Disable polling, use native file watching
- Reduce bundle size
- Use USB instead of WiFi

**Changes not reflecting:**
- Hard refresh on device (Ctrl+Shift+R)
- Clear browser cache
- Restart Vite server

## Integration with Build Interface

```js
// In build.html, add real-time code sync
const syncToVite = async (code) => {
  await fetch('http://localhost:3001/api/update', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      file: 'src/App.jsx',
      content: code
    })
  });
  // Device will auto-reload via Vite HMR
};
```

## Production Ready Setup

For production-grade live preview:

1. **Docker container** with Vite + hot reload
2. **Redis pub/sub** for multi-device sync
3. **Authentication** for secure device pairing
4. **Session management** to track device connections
5. **Error overlay** on device for debugging

## Resources

- [Vite HMR API](https://vitejs.dev/guide/api-hmr.html)
- [Android USB Debugging](https://developer.android.com/studio/debug/dev-options)
- [iOS Safari Web Inspector](https://webkit.org/web-inspector/)
