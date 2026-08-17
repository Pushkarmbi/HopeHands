import { spawn } from 'node:child_process';

const forwarded = process.argv.slice(2).filter((argument) => argument !== '--strictPort');
const child = spawn('./node_modules/.bin/ng', ['serve', ...forwarded], {
  cwd: process.cwd(),
  env: process.env,
  stdio: 'inherit',
});

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => child.kill(signal));
}

child.on('exit', (code, signal) => {
  if (signal) process.kill(process.pid, signal);
  else process.exit(code ?? 1);
});
