import { spawn } from 'node:child_process';
const args = process.argv.slice(2);
function option(...names) { for (const name of names) { const i = args.indexOf(name); if (i >= 0 && args[i + 1]) return args[i + 1]; } }
const child = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'dev', '--hostname', option('--host', '--hostname') || '0.0.0.0', '--port', option('--port') || '3000'], { stdio: 'inherit' });
for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => child.kill(signal));
child.on('exit', code => process.exit(code ?? 0));
child.on('error', error => { console.error(error.message); process.exit(1); });
