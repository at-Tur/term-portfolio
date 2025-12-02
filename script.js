const pages = ['home', 'profile', 'projects'];
let commandHistory = [];
let historyIndex = -1;
let outputLines = [];
const MAX_OUTPUT_LINES = 4;

const commands = ['home', 'profile', 'projects', 'help', 'clear', 'theme'];

function navigate(page, fromCLI = false) {
    pages.forEach(p => {
        document.getElementById(p).classList.remove('active');
    });
    document.getElementById(page).classList.add('active');
    
    // Update main content alignment based on page
    const mainContent = document.getElementById('main-content-area');
    if (page === 'home') {
        mainContent.className = 'main-content centered';
    } else {
        mainContent.className = 'main-content top-aligned';
    }
    
    if (fromCLI) {
        addOutput(`> Navigated to ${page.toUpperCase()}`);
    }
}

function addOutput(text) {
    outputLines.push(text);
    if (outputLines.length > MAX_OUTPUT_LINES) {
        outputLines.shift();
    }
    updateOutputDisplay();
}

function updateOutputDisplay() {
    const outputArea = document.getElementById('output-area');
    if (outputLines.length > 0) {
        outputArea.innerHTML = outputLines.map(line => 
            `<div class="output-line">${line}</div>`
        ).join('');
        outputArea.classList.add('has-content');
    } else {
        outputArea.innerHTML = '';
        outputArea.classList.remove('has-content');
    }
}

function toggleTheme(fromCLI = false) {
    document.body.classList.toggle('inverted');
    const isInverted = document.body.classList.contains('inverted');
    if (fromCLI) {
        addOutput(`> Theme: ${isInverted ? 'INVERTED' : 'NORMAL'}`);
    }
}

function getAutocomplete(input) {
    if (!input) return '';
    const matches = commands.filter(cmd => cmd.startsWith(input.toLowerCase()));
    return matches.length === 1 ? matches[0] : '';
}

function updateAutocompleteHint(input) {
    const hint = getAutocomplete(input);
    const hintEl = document.getElementById('autocomplete-hint');
    if (hint && hint !== input.toLowerCase()) {
        hintEl.textContent = input + hint.substring(input.length);
    } else {
        hintEl.textContent = '';
    }
}

function processCommand(cmd) {
    const command = cmd.trim().toLowerCase();
    if (!command) return;
    
    commandHistory.push(command);
    historyIndex = commandHistory.length;

    switch(command) {
        case 'home':
        case 'h':
            navigate('home', true);
            break;
        case 'profile':
        case 'j':
            navigate('profile', true);
            break;
        case 'projects':
        case 'k':
            navigate('projects', true);
            break;
        case 'l':
            const currentIndex = pages.findIndex(p => document.getElementById(p).classList.contains('active'));
            const nextIndex = (currentIndex + 1) % pages.length;
            navigate(pages[nextIndex], true);
            break;
        case 'theme':
            toggleTheme(true);
            break;
        case 'help':
            const helpText = `PORTFOLIO TERMINAL - COMMAND REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

NAVIGATION COMMANDS:
  home      - Return to main portfolio page
  profile   - View resume and skills
  projects  - Browse project showcase
  h         - Go to home (vim-style)
  j         - Go to profile (vim-style)
  k         - Go to projects (vim-style)
  l         - Navigate to next page (vim-style)

SYSTEM COMMANDS:
  theme     - Toggle color scheme (normal/inverted)
  clear     - Clear command input
  help      - Display this help menu

TIPS:
  • Use TAB for command autocomplete
  • Use ↑/↓ arrows for command history
  • Commands work from both CLI and buttons
  • Type partial commands and TAB to complete
  • Use vim-style hjkl navigation

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`;
            alert(helpText);
            addOutput('> Help displayed');
            break;
        case 'clear':
            document.getElementById('command-input').value = '';
            updateAutocompleteHint('');
            outputLines = [];
            updateOutputDisplay();
            break;
        default:
            addOutput(`> Unknown command: ${command}`);
            addOutput('> Type "help" for available commands');
    }
}

const commandInput = document.getElementById('command-input');

commandInput.addEventListener('input', (e) => {
    updateAutocompleteHint(e.target.value);
});

commandInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        processCommand(e.target.value);
        e.target.value = '';
        updateAutocompleteHint('');
    } else if (e.key === 'Tab') {
        e.preventDefault();
        const autocomplete = getAutocomplete(e.target.value);
        if (autocomplete) {
            e.target.value = autocomplete;
            updateAutocompleteHint(autocomplete);
        }
    } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (historyIndex > 0) {
            historyIndex--;
            e.target.value = commandHistory[historyIndex];
            updateAutocompleteHint(commandHistory[historyIndex]);
        }
    } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (historyIndex < commandHistory.length - 1) {
            historyIndex++;
            e.target.value = commandHistory[historyIndex];
            updateAutocompleteHint(commandHistory[historyIndex]);
        } else {
            historyIndex = commandHistory.length;
            e.target.value = '';
            updateAutocompleteHint('');
        }
    }
});

// Global keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Only trigger if not in input field
    if (e.target.id === 'command-input') return;
    
    switch(e.key.toLowerCase()) {
        case 'h':
            navigate('home');
            break;
        case 'j':
            navigate('profile');
            break;
        case 'k':
            navigate('projects');
            break;
        case 'l':
            const currentIndex = pages.findIndex(p => document.getElementById(p).classList.contains('active'));
            const nextIndex = (currentIndex + 1) % pages.length;
            navigate(pages[nextIndex]);
            break;
    }
});

// Mobile menu functions
function toggleMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    menu.classList.toggle('mobile-open');
}

function closeMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    menu.classList.remove('mobile-open');
}

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    const menu = document.getElementById('mobile-menu');
    const toggle = document.querySelector('.menu-toggle');
    if (!menu.contains(e.target) && !toggle.contains(e.target)) {
        menu.classList.remove('mobile-open');
    }
});
