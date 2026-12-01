import { spawn, exec, execSync } from 'node:child_process';
import http from 'node:http';
import https from 'node:https';
import path from 'node:path';
import fs from 'node:fs';
import os from 'node:os';
import { Resolver } from 'node:dns/promises';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const PROJECT_ID = 'jessica-barranco';
const PROJECT_TITLE_MARKER = 'Jessica Vargas';
const BIN_DIR = path.join(ROOT_DIR, 'bin');
const CLOUDFLARED_BIN = path.join(BIN_DIR, 'cloudflared.exe');

function getLocalIp() {
  const ifaces = os.networkInterfaces();
  for (const name of Object.keys(ifaces)) {
    for (const net of ifaces[name] || []) {
      if (net.family === 'IPv4' && !net.internal) return net.address;
    }
  }
  return '127.0.0.1';
}

function fetchLocal(port, urlPath = '/') {
  return new Promise((resolve) => {
    const req = http.get(`http://127.0.0.1:${port}${urlPath}`, (res) => {
      let body = '';
      res.on('data', (chunk) => { body += chunk.toString(); });
      res.on('end', () => resolve({ open: true, status: res.statusCode, body }));
    });
    req.on('error', () => resolve({ open: false, status: 0, body: '' }));
    req.setTimeout(1200, () => {
      try { req.destroy(); } catch {}
      resolve({ open: false, status: 0, body: '' });
    });
  });
}

async function waitForCloudflareDns(hostname) {
  const resolver = new Resolver();
  resolver.setServers(['1.1.1.1', '8.8.8.8']);
  for (let i = 0; i < 15; i++) {
    try {
      const addrs = await resolver.resolve4(hostname);
      if (addrs?.length > 0) return true;
    } catch {
      // still propagating
    }
    await new Promise((r) => setTimeout(r, 1500));
  }
  return false;
}

function probeHttps(url) {
  return new Promise((resolve) => {
    const req = https.get(url, (res) => {
      res.resume();
      resolve(res.statusCode >= 200 && res.statusCode < 400);
    });
    req.on('error', () => resolve(false));
    req.setTimeout(3500, () => {
      try { req.destroy(); } catch {}
      resolve(false);
    });
  });
}

async function waitForHttpsReady(url) {
  for (let i = 0; i < 12; i++) {
    if (await probeHttps(url)) return true;
    await new Promise((r) => setTimeout(r, 1800));
  }
  return false;
}

async function waitForMatch(port, urlPath, matcher, maxAttempts = 35) {
  for (let i = 0; i < maxAttempts; i++) {
    const res = await fetchLocal(port, urlPath);
    if (res.open && matcher(res.body)) return true;
    await new Promise((r) => setTimeout(r, 350));
  }
  return false;
}

async function resolveProjectPorts() {
  let apiPort = 4000;
  let apiAlreadyOurs = false;
  for (let p = 4000; p < 4020; p++) {
    const res = await fetchLocal(p, '/api/health');
    if (!res.open) {
      apiPort = p;
      break;
    }
    if (res.body.includes(PROJECT_ID)) {
      apiPort = p;
      apiAlreadyOurs = true;
      break;
    }
  }

  let webPort = 5173;
  let webAlreadyOurs = false;
  for (let p = 5173; p < 5193; p++) {
    const res = await fetchLocal(p, '/');
    if (!res.open) {
      webPort = p;
      break;
    }
    if (res.body.includes(PROJECT_TITLE_MARKER)) {
      webPort = p;
      webAlreadyOurs = true;
      break;
    }
  }

  return { apiPort, apiAlreadyOurs, webPort, webAlreadyOurs };
}

async function ensureServers(childProcs) {
  const { apiPort, apiAlreadyOurs, webPort, webAlreadyOurs } = await resolveProjectPorts();

  if (apiAlreadyOurs && webAlreadyOurs) {
    console.log(`[1/3] ✓ Servidores de Jessica Vargas (Barranco) activos en :${apiPort} y :${webPort}.`);
    return { apiPort, webPort };
  }

  console.log('[1/3] Iniciando servidores exclusivos de Jessica Vargas (Barranco)...');
  if (!apiAlreadyOurs) {
    const apiProc = spawn(process.execPath, ['src/server.js'], {
      cwd: path.join(ROOT_DIR, 'backend'),
      stdio: 'ignore',
      env: { ...process.env, PORT: String(apiPort) }
    });
    childProcs.push(apiProc);
    await waitForMatch(apiPort, '/api/health', (b) => b.includes(PROJECT_ID), 25);
    console.log(`      ✓ Backend Barranco listo en http://127.0.0.1:${apiPort}`);
  } else {
    console.log(`      ✓ Backend Barranco ya activo en http://127.0.0.1:${apiPort}`);
  }

  if (!webAlreadyOurs) {
    const viteCmd = process.platform === 'win32' ? 'npm.cmd' : 'npm';
    const webProc = spawn(
      viteCmd,
      ['--workspace=frontend', 'run', 'dev', '--', '--host', '--port', String(webPort), '--strictPort'],
      {
        cwd: ROOT_DIR,
        stdio: 'ignore',
        shell: true,
        env: { ...process.env, VITE_API_TARGET: `http://127.0.0.1:${apiPort}` }
      }
    );
    childProcs.push(webProc);
    await waitForMatch(webPort, '/', (b) => b.includes(PROJECT_TITLE_MARKER), 40);
    console.log(`      ✓ Frontend Barranco listo en http://127.0.0.1:${webPort}`);
  } else {
    console.log(`      ✓ Frontend Barranco ya activo en http://127.0.0.1:${webPort}`);
  }

  return { apiPort, webPort };
}

async function main() {
  try { execSync('taskkill /f /im cloudflared.exe 2>nul', { stdio: 'ignore', shell: true }); } catch {}
  const childProcs = [];
  const { webPort } = await ensureServers(childProcs);

  console.log('\n[2/3] Verificando componente Cloudflare Tunnel...');
  if (!fs.existsSync(BIN_DIR)) fs.mkdirSync(BIN_DIR, { recursive: true });
  if (!fs.existsSync(CLOUDFLARED_BIN)) {
    console.log('      Descargando cloudflared.exe...');
    execSync(
      `curl -L -o "${CLOUDFLARED_BIN}" https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-windows-amd64.exe`,
      { stdio: 'inherit' }
    );
  }
  console.log('      ✓ Componente Cloudflare listo.');

  console.log(`\n[3/3] Conectando Cloudflare Tunnel (HTTP/2) hacia Barranco (http://127.0.0.1:${webPort})...\n`);
  const tunnel = spawn(
    CLOUDFLARED_BIN,
    ['tunnel', '--protocol', 'http2', '--url', `http://127.0.0.1:${webPort}`, '--no-autoupdate'],
    { cwd: ROOT_DIR }
  );

  let publicUrl = '';
  let tunnelRegistered = false;
  let announced = false;
  let fullBuffer = '';
  const localIp = getLocalIp();

  const tryAnnounce = async () => {
    if (announced || !publicUrl || !tunnelRegistered) return;
    announced = true;
    const { hostname } = new URL(publicUrl);
    console.log('      ⏳ Esperando propagación DNS y respuesta HTTPS...');
    await waitForCloudflareDns(hostname);
    try { execSync('ipconfig /flushdns 2>nul', { stdio: 'ignore', shell: true }); } catch {}
    await waitForHttpsReady(publicUrl);

    try {
      const clipProc = spawn('clip', { stdio: ['pipe', 'ignore', 'ignore'] });
      clipProc.stdin.write(publicUrl);
      clipProc.stdin.end();
    } catch {}

    console.log('\n' + '='.repeat(72));
    console.log('  🌐 ¡ENLACE TEMPORAL DE BARRANCO (JESSICA VARGAS) LISTO!');
    console.log('='.repeat(72));
    console.log(`\n  🌍 ENLACE PÚBLICO (WhatsApp / Internet): ${publicUrl}`);
    console.log(`  📱 ENLACE LOCAL WI-FI:                  http://${localIp}:${webPort}`);
    console.log('  📋 ¡Copiado automáticamente al portapapeles!\n');
    console.log('='.repeat(72));
    try { exec(`start "" "${publicUrl}"`); } catch {}
    console.log('\n  📌 Mantén esta ventana abierta mientras compartas el enlace (Ctrl+C para cerrar).\n');
  };

  const onData = (data) => {
    fullBuffer += data.toString();
    if (!publicUrl) {
      const match = fullBuffer.match(/https:\/\/[a-zA-Z0-9-]+\.trycloudflare\.com/);
      if (match) publicUrl = match[0];
    }
    if (!tunnelRegistered && fullBuffer.includes('Registered tunnel connection')) {
      tunnelRegistered = true;
    }
    tryAnnounce();
  };

  tunnel.stdout.on('data', onData);
  tunnel.stderr.on('data', onData);

  const cleanup = () => {
    try { tunnel.kill(); } catch {}
    for (const p of childProcs) { try { p.kill(); } catch {} }
    process.exit(0);
  };
  process.on('SIGINT', cleanup);
  process.on('SIGTERM', cleanup);
}

main().catch((err) => {
  console.error('\n[!] Error al generar enlace temporal:', err.message);
  process.exit(1);
});
