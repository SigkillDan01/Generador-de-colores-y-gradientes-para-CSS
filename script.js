document.getElementById('generate').addEventListener('click', generateGradient);
document.getElementById('colors').addEventListener('input', updateColorInputs);

function generateGradient() {
    const numColors = document.getElementById('colors').value;
    let colorStops = [];

    for (let i = 1; i <= numColors; i++) {
        const colorValue = document.getElementById(`color${i}`).value;
        colorStops.push(colorValue);
    }

    const gradient = `linear-gradient(to right, ${colorStops.join(', ')})`;
    document.querySelector('.gradient-container').style.background = gradient;

    // Mostrar el código CSS generado
    const cssCode = `background: ${gradient};`;
    document.getElementById('css-output').textContent = cssCode;
}

function updateColorInputs() {
    const numColors = document.getElementById('colors').value;
    const colorInputsContainer = document.getElementById('color-inputs');

    // Limpiar entradas anteriores
    colorInputsContainer.innerHTML = '';

    for (let i = 1; i <= numColors; i++) {
        const label = document.createElement('label');
        label.setAttribute('for', `color${i}`);
        label.textContent = `Color ${i}:`;

        const input = document.createElement('input');
        input.setAttribute('type', 'color');
        input.setAttribute('id', `color${i}`);
        input.setAttribute('name', `color${i}`);
        input.setAttribute('value', getRandomColor());

        colorInputsContainer.appendChild(label);
        colorInputsContainer.appendChild(input);
    }
}

function getRandomColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

// Inicializar con 2 colores
updateColorInputs();