import './style.css'
import { runSRP } from './01-srp/product-bloc';
import { runOCP } from './02-ocp/news-service';
import { runLSP } from './03-lsp/vehicle-manager';
import { runISP } from './04-isp/bird-catalog';
import { runDIP } from './05-dip/post-service';

const output = document.querySelector<HTMLDivElement>('#output')!;

const logToScreen = (message: string, isHeader: boolean = false) => {
    if (isHeader) {
        output.innerHTML = `<strong>--- ${message} ---</strong>\n\n`;
    } else {
        output.innerHTML += `${message}\n`;
    }
};

// Redirigir console.log para mostrar en pantalla también
const originalLog = console.log;
console.log = (...args: any[]) => {
    originalLog(...args);
    const msg = args.map(arg => 
        typeof arg === 'object' ? JSON.stringify(arg, null, 2) : arg
    ).join(' ');
    logToScreen(msg);
};

document.querySelector('#btn-srp')?.addEventListener('click', () => {
    logToScreen('Ejecutando SRP (Single Responsibility Principle)', true);
    runSRP();
});

document.querySelector('#btn-ocp')?.addEventListener('click', async () => {
    logToScreen('Ejecutando OCP (Open/Closed Principle)', true);
    await runOCP();
});

document.querySelector('#btn-lsp')?.addEventListener('click', () => {
    logToScreen('Ejecutando LSP (Liskov Substitution Principle)', true);
    runLSP();
});

document.querySelector('#btn-isp')?.addEventListener('click', () => {
    logToScreen('Ejecutando ISP (Interface Segregation Principle)', true);
    runISP();
});

document.querySelector('#btn-dip')?.addEventListener('click', async () => {
    logToScreen('Ejecutando DIP (Dependency Inversion Principle)', true);
    await runDIP();
});

logToScreen('Selecciona un principio cualquiera arriba :3', true);
