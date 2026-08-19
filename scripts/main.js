let actualPath = '~';

const createNewLine = (path) => {
    return `<div class="terminal-line">
                <b><span class="path">User<span class="static">:</span> ${path}<span class="static">$</span></span></b>
                <textarea class="terminal-input" rows="1"></textarea>
            </div>`;
}

const addNewLine = (path) => {
    const terminal = document.getElementById('terminal');
    if (!terminal) return;
    
    terminal.insertAdjacentHTML('beforeend', createNewLine(path));

    const activeInput = terminal.querySelector('.terminal-input:last-of-type');
    if (activeInput) activeInput.focus();
} 

const transformIntoNonWriteableLine = (textarea) => {
    const span = document.createElement('span');
    span.className = 'text-input';
    span.textContent = textarea.value;

    textarea.replaceWith(span);
}

document.addEventListener("DOMContentLoaded", () => {
    const terminal = document.getElementById('terminal');

    addNewLine(actualPath);

    terminal.addEventListener('keydown', (event) => {
        if (event.target.classList.contains('terminal-input') && event.key === 'Enter') {
            event.preventDefault();

            const textarea = event.target;
            const command = textarea.value.trim();
            transformIntoNonWriteableLine(textarea);

            addNewLine(actualPath);
        }
    })
});


