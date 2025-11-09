const keysLayout = [
    ['q','w','e','r','t','y','u','i','o','p'],
    ['a','s','d','f','g','h','j','k','l'],
    ['Shift','z','x','c','v','b','n','m','Backspace'],
    ['Space']
];

const keyboardEl = document.getElementById('keyboard');
const textareaEl = document.getElementById('textInput');

let shiftActive = false;

// keyboard HTML and event handling
function createKeyboard() {
    keyboardEl.innerHTML = '';
    keysLayout.forEach(row => {
        const rowEl = document.createElement('div');
        rowEl.className = 'keyboard-row';
        row.forEach(key => {
            const keyBtn = document.createElement('button');
            keyBtn.type = 'button';
            keyBtn.className = 'key';
            keyBtn.textContent = getKeyLabel(key);
            if (['Shift','Space','Backspace'].includes(key)) {
                keyBtn.classList.add('special');
            }
            keyBtn.dataset.key = key;
            keyBtn.addEventListener('click', () => handleKeyPress(keyBtn, key));
            rowEl.appendChild(keyBtn);
        });
        keyboardEl.appendChild(rowEl);
    });
}

// Returns key label depending on shift state
function getKeyLabel(key) {
    if (key.length === 1) {
        return shiftActive ? key.toUpperCase() : key;
    }
    if (key === 'Space') return 'Space';
    return key;
}

// Handles presses for all keys
function handleKeyPress(btnEl, key) {
    btnEl.classList.add('pressed');
    setTimeout(() => btnEl.classList.remove('pressed'), 130);

    textareaEl.focus();

    if (key === 'Shift') {
        handleShift();
        updateKeyLabels();
    } else if (key === 'Backspace') {
        handleBackspace();
    } else if (key === 'Space') {
        insertAtCaret(' ');
    } else if (key.length === 1) {
        const char = shiftActive ? key.toUpperCase() : key;
        insertAtCaret(char);
        // Shift stays on as toggle, not auto-off
    }
}

// Toggles the shift state
function handleShift() {
    shiftActive = !shiftActive;
}

// Updates the key labels to reflect shift state
function updateKeyLabels() {
    document.querySelectorAll('.key').forEach(btn => {
        const key = btn.dataset.key;
        btn.textContent = getKeyLabel(key);
    });
}

// Handles the backspace function
function handleBackspace() {
    const { selectionStart: start, selectionEnd: end, value } = textareaEl;
    if (start !== end) {
        // Delete selected text
        textareaEl.value = value.slice(0, start) + value.slice(end);
        textareaEl.selectionStart = textareaEl.selectionEnd = start;
    } else if (start > 0) {
        textareaEl.value = value.slice(0, start - 1) + value.slice(end);
        textareaEl.selectionStart = textareaEl.selectionEnd = start - 1;
    }
}

// Insert character at caret, update selection
function insertAtCaret(str) {
    const { selectionStart: start, selectionEnd: end, value } = textareaEl;
    textareaEl.value = value.slice(0, start) + str + value.slice(end);
    const newPos = start + str.length;
    textareaEl.selectionStart = textareaEl.selectionEnd = newPos;
}

createKeyboard();


textareaEl.addEventListener('keydown', e => {
    if (e.key === 'Shift') {
        handleShift();
        updateKeyLabels();
        e.preventDefault();
    }
});
