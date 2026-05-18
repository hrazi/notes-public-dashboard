// Theme System for Quick Notes
// This file provides theme switching functionality across all pages

const THEMES = {
    'midnight': {
        name: 'Midnight Purple',
        icon: '🌙',
        colors: {
            '--bg-gradient-1': '#0f0c29',
            '--bg-gradient-2': '#302b63',
            '--bg-gradient-3': '#24243e',
            '--accent-1': '#667eea',
            '--accent-2': '#764ba2',
            '--accent-light': '#a5b4fc',
            '--text-primary': '#e0e0e0',
            '--text-secondary': 'rgba(255, 255, 255, 0.7)',
            '--text-tertiary': 'rgba(255, 255, 255, 0.5)',
            '--card-bg': 'rgba(255, 255, 255, 0.08)',
            '--card-border': 'rgba(255, 255, 255, 0.1)',
            '--hover-bg': 'rgba(255, 255, 255, 0.15)'
        }
    },
    'ocean': {
        name: 'Ocean Blue',
        icon: '🌊',
        colors: {
            '--bg-gradient-1': '#0a192f',
            '--bg-gradient-2': '#1e3a5f',
            '--bg-gradient-3': '#172a45',
            '--accent-1': '#64ffda',
            '--accent-2': '#00d4ff',
            '--accent-light': '#8df2e5',
            '--text-primary': '#e6f1ff',
            '--text-secondary': 'rgba(230, 241, 255, 0.7)',
            '--text-tertiary': 'rgba(230, 241, 255, 0.5)',
            '--card-bg': 'rgba(100, 255, 218, 0.05)',
            '--card-border': 'rgba(100, 255, 218, 0.15)',
            '--hover-bg': 'rgba(100, 255, 218, 0.1)'
        }
    },
    'forest': {
        name: 'Forest Green',
        icon: '🌲',
        colors: {
            '--bg-gradient-1': '#0a2e1a',
            '--bg-gradient-2': '#1a4d2e',
            '--bg-gradient-3': '#163d24',
            '--accent-1': '#4ade80',
            '--accent-2': '#22c55e',
            '--accent-light': '#86efac',
            '--text-primary': '#e8f5e9',
            '--text-secondary': 'rgba(232, 245, 233, 0.7)',
            '--text-tertiary': 'rgba(232, 245, 233, 0.5)',
            '--card-bg': 'rgba(74, 222, 128, 0.05)',
            '--card-border': 'rgba(74, 222, 128, 0.15)',
            '--hover-bg': 'rgba(74, 222, 128, 0.1)'
        }
    },
    'sunset': {
        name: 'Sunset Orange',
        icon: '🌅',
        colors: {
            '--bg-gradient-1': '#2d1b0e',
            '--bg-gradient-2': '#4a2c1a',
            '--bg-gradient-3': '#3d2416',
            '--accent-1': '#fb923c',
            '--accent-2': '#f97316',
            '--accent-light': '#fdba74',
            '--text-primary': '#fff7ed',
            '--text-secondary': 'rgba(255, 247, 237, 0.7)',
            '--text-tertiary': 'rgba(255, 247, 237, 0.5)',
            '--card-bg': 'rgba(251, 146, 60, 0.05)',
            '--card-border': 'rgba(251, 146, 60, 0.15)',
            '--hover-bg': 'rgba(251, 146, 60, 0.1)'
        }
    },
    'rose': {
        name: 'Rose Pink',
        icon: '🌸',
        colors: {
            '--bg-gradient-1': '#2d0a1f',
            '--bg-gradient-2': '#4a1a35',
            '--bg-gradient-3': '#3d152b',
            '--accent-1': '#f472b6',
            '--accent-2': '#ec4899',
            '--accent-light': '#f9a8d4',
            '--text-primary': '#fce7f3',
            '--text-secondary': 'rgba(252, 231, 243, 0.7)',
            '--text-tertiary': 'rgba(252, 231, 243, 0.5)',
            '--card-bg': 'rgba(244, 114, 182, 0.05)',
            '--card-border': 'rgba(244, 114, 182, 0.15)',
            '--hover-bg': 'rgba(244, 114, 182, 0.1)'
        }
    },
    'slate': {
        name: 'Slate Gray',
        icon: '⚡',
        colors: {
            '--bg-gradient-1': '#0f172a',
            '--bg-gradient-2': '#1e293b',
            '--bg-gradient-3': '#1a2332',
            '--accent-1': '#94a3b8',
            '--accent-2': '#64748b',
            '--accent-light': '#cbd5e1',
            '--text-primary': '#f1f5f9',
            '--text-secondary': 'rgba(241, 245, 249, 0.7)',
            '--text-tertiary': 'rgba(241, 245, 249, 0.5)',
            '--card-bg': 'rgba(148, 163, 184, 0.05)',
            '--card-border': 'rgba(148, 163, 184, 0.15)',
            '--hover-bg': 'rgba(148, 163, 184, 0.1)'
        }
    },
    'cyberpunk': {
        name: 'Cyberpunk',
        icon: '🎮',
        colors: {
            '--bg-gradient-1': '#0d0221',
            '--bg-gradient-2': '#240046',
            '--bg-gradient-3': '#1a0133',
            '--accent-1': '#ff0080',
            '--accent-2': '#00ffff',
            '--accent-light': '#ff66b3',
            '--text-primary': '#ffffff',
            '--text-secondary': 'rgba(255, 255, 255, 0.8)',
            '--text-tertiary': 'rgba(255, 255, 255, 0.6)',
            '--card-bg': 'rgba(255, 0, 128, 0.05)',
            '--card-border': 'rgba(255, 0, 128, 0.2)',
            '--hover-bg': 'rgba(255, 0, 128, 0.1)'
        }
    },
    'nord': {
        name: 'Nord',
        icon: '❄️',
        colors: {
            '--bg-gradient-1': '#2e3440',
            '--bg-gradient-2': '#3b4252',
            '--bg-gradient-3': '#36394a',
            '--accent-1': '#88c0d0',
            '--accent-2': '#81a1c1',
            '--accent-light': '#8fbcbb',
            '--text-primary': '#eceff4',
            '--text-secondary': 'rgba(236, 239, 244, 0.7)',
            '--text-tertiary': 'rgba(236, 239, 244, 0.5)',
            '--card-bg': 'rgba(136, 192, 208, 0.05)',
            '--card-border': 'rgba(136, 192, 208, 0.15)',
            '--hover-bg': 'rgba(136, 192, 208, 0.1)'
        }
    },
    'dracula': {
        name: 'Dracula',
        icon: '🧛',
        colors: {
            '--bg-gradient-1': '#282a36',
            '--bg-gradient-2': '#44475a',
            '--bg-gradient-3': '#353746',
            '--accent-1': '#bd93f9',
            '--accent-2': '#ff79c6',
            '--accent-light': '#d5b3ff',
            '--text-primary': '#f8f8f2',
            '--text-secondary': 'rgba(248, 248, 242, 0.7)',
            '--text-tertiary': 'rgba(248, 248, 242, 0.5)',
            '--card-bg': 'rgba(189, 147, 249, 0.05)',
            '--card-border': 'rgba(189, 147, 249, 0.15)',
            '--hover-bg': 'rgba(189, 147, 249, 0.1)'
        }
    },
    'monokai': {
        name: 'Monokai',
        icon: '🎯',
        colors: {
            '--bg-gradient-1': '#1e1e1e',
            '--bg-gradient-2': '#2d2d2d',
            '--bg-gradient-3': '#252525',
            '--accent-1': '#a6e22e',
            '--accent-2': '#f92672',
            '--accent-light': '#c4f76a',
            '--text-primary': '#f8f8f2',
            '--text-secondary': 'rgba(248, 248, 242, 0.7)',
            '--text-tertiary': 'rgba(248, 248, 242, 0.5)',
            '--card-bg': 'rgba(166, 226, 46, 0.05)',
            '--card-border': 'rgba(166, 226, 46, 0.15)',
            '--hover-bg': 'rgba(166, 226, 46, 0.1)'
        }
    },
    'gruvbox': {
        name: 'Gruvbox',
        icon: '🍂',
        colors: {
            '--bg-gradient-1': '#1d2021',
            '--bg-gradient-2': '#3c3836',
            '--bg-gradient-3': '#282828',
            '--accent-1': '#fabd2f',
            '--accent-2': '#fe8019',
            '--accent-light': '#ffd966',
            '--text-primary': '#ebdbb2',
            '--text-secondary': 'rgba(235, 219, 178, 0.7)',
            '--text-tertiary': 'rgba(235, 219, 178, 0.5)',
            '--card-bg': 'rgba(250, 189, 47, 0.05)',
            '--card-border': 'rgba(250, 189, 47, 0.15)',
            '--hover-bg': 'rgba(250, 189, 47, 0.1)'
        }
    },
    'tokyo': {
        name: 'Tokyo Night',
        icon: '🗼',
        colors: {
            '--bg-gradient-1': '#1a1b26',
            '--bg-gradient-2': '#24283b',
            '--bg-gradient-3': '#1f2335',
            '--accent-1': '#7aa2f7',
            '--accent-2': '#bb9af7',
            '--accent-light': '#a0c4ff',
            '--text-primary': '#c0caf5',
            '--text-secondary': 'rgba(192, 202, 245, 0.7)',
            '--text-tertiary': 'rgba(192, 202, 245, 0.5)',
            '--card-bg': 'rgba(122, 162, 247, 0.05)',
            '--card-border': 'rgba(122, 162, 247, 0.15)',
            '--hover-bg': 'rgba(122, 162, 247, 0.1)'
        }
    },
    'solarized': {
        name: 'Solarized Dark',
        icon: '☀️',
        colors: {
            '--bg-gradient-1': '#002b36',
            '--bg-gradient-2': '#073642',
            '--bg-gradient-3': '#023842',
            '--accent-1': '#268bd2',
            '--accent-2': '#2aa198',
            '--accent-light': '#5fb3e8',
            '--text-primary': '#fdf6e3',
            '--text-secondary': 'rgba(253, 246, 227, 0.7)',
            '--text-tertiary': 'rgba(253, 246, 227, 0.5)',
            '--card-bg': 'rgba(38, 139, 210, 0.05)',
            '--card-border': 'rgba(38, 139, 210, 0.15)',
            '--hover-bg': 'rgba(38, 139, 210, 0.1)'
        }
    },
    'material': {
        name: 'Material Dark',
        icon: '💎',
        colors: {
            '--bg-gradient-1': '#212121',
            '--bg-gradient-2': '#424242',
            '--bg-gradient-3': '#303030',
            '--accent-1': '#82aaff',
            '--accent-2': '#c792ea',
            '--accent-light': '#b3d4ff',
            '--text-primary': '#eeffff',
            '--text-secondary': 'rgba(238, 255, 255, 0.7)',
            '--text-tertiary': 'rgba(238, 255, 255, 0.5)',
            '--card-bg': 'rgba(130, 170, 255, 0.05)',
            '--card-border': 'rgba(130, 170, 255, 0.15)',
            '--hover-bg': 'rgba(130, 170, 255, 0.1)'
        }
    },
    'synthwave': {
        name: 'Synthwave',
        icon: '🌆',
        colors: {
            '--bg-gradient-1': '#1a0933',
            '--bg-gradient-2': '#2d1b69',
            '--bg-gradient-3': '#221247',
            '--accent-1': '#f92aad',
            '--accent-2': '#fede5d',
            '--accent-light': '#ff6ad5',
            '--text-primary': '#ffeeff',
            '--text-secondary': 'rgba(255, 238, 255, 0.7)',
            '--text-tertiary': 'rgba(255, 238, 255, 0.5)',
            '--card-bg': 'rgba(249, 42, 173, 0.05)',
            '--card-border': 'rgba(249, 42, 173, 0.2)',
            '--hover-bg': 'rgba(249, 42, 173, 0.1)'
        }
    },
    'abyss': {
        name: 'Abyss',
        icon: '🌑',
        colors: {
            '--bg-gradient-1': '#000c18',
            '--bg-gradient-2': '#001628',
            '--bg-gradient-3': '#00101f',
            '--accent-1': '#6688cc',
            '--accent-2': '#225588',
            '--accent-light': '#88aadd',
            '--text-primary': '#d9f0ff',
            '--text-secondary': 'rgba(217, 240, 255, 0.7)',
            '--text-tertiary': 'rgba(217, 240, 255, 0.5)',
            '--card-bg': 'rgba(102, 136, 204, 0.05)',
            '--card-border': 'rgba(102, 136, 204, 0.15)',
            '--hover-bg': 'rgba(102, 136, 204, 0.1)'
        }
    },
    'aurora': {
        name: 'Aurora',
        icon: '🌌',
        colors: {
            '--bg-gradient-1': '#0a1628',
            '--bg-gradient-2': '#1a2f4f',
            '--bg-gradient-3': '#122239',
            '--accent-1': '#00ff9f',
            '--accent-2': '#00d4ff',
            '--accent-light': '#5fffb8',
            '--text-primary': '#e0ffff',
            '--text-secondary': 'rgba(224, 255, 255, 0.7)',
            '--text-tertiary': 'rgba(224, 255, 255, 0.5)',
            '--card-bg': 'rgba(0, 255, 159, 0.05)',
            '--card-border': 'rgba(0, 255, 159, 0.15)',
            '--hover-bg': 'rgba(0, 255, 159, 0.1)'
        }
    },
    'ember': {
        name: 'Ember',
        icon: '🔥',
        colors: {
            '--bg-gradient-1': '#1a0e0a',
            '--bg-gradient-2': '#331c14',
            '--bg-gradient-3': '#26140e',
            '--accent-1': '#ff6b35',
            '--accent-2': '#ff9933',
            '--accent-light': '#ffaa66',
            '--text-primary': '#ffe8d6',
            '--text-secondary': 'rgba(255, 232, 214, 0.7)',
            '--text-tertiary': 'rgba(255, 232, 214, 0.5)',
            '--card-bg': 'rgba(255, 107, 53, 0.05)',
            '--card-border': 'rgba(255, 107, 53, 0.15)',
            '--hover-bg': 'rgba(255, 107, 53, 0.1)'
        }
    },
    'lavender': {
        name: 'Lavender',
        icon: '💜',
        colors: {
            '--bg-gradient-1': '#1a0f1f',
            '--bg-gradient-2': '#2e1a3d',
            '--bg-gradient-3': '#22142b',
            '--accent-1': '#b794f6',
            '--accent-2': '#d4a5f9',
            '--accent-light': '#d5b3ff',
            '--text-primary': '#f5e6ff',
            '--text-secondary': 'rgba(245, 230, 255, 0.7)',
            '--text-tertiary': 'rgba(245, 230, 255, 0.5)',
            '--card-bg': 'rgba(183, 148, 246, 0.05)',
            '--card-border': 'rgba(183, 148, 246, 0.15)',
            '--hover-bg': 'rgba(183, 148, 246, 0.1)'
        }
    }
};

// Get current theme from localStorage
function getCurrentTheme() {
    return localStorage.getItem('quicknotes-theme') || 'midnight';
}

// Apply theme to document
function applyTheme(themeKey) {
    const theme = THEMES[themeKey];
    if (!theme) return;

    const root = document.documentElement;

    // Apply CSS variables
    Object.entries(theme.colors).forEach(([key, value]) => {
        root.style.setProperty(key, value);
    });

    // Apply background gradient
    document.body.style.background = `linear-gradient(135deg, ${theme.colors['--bg-gradient-1']} 0%, ${theme.colors['--bg-gradient-2']} 50%, ${theme.colors['--bg-gradient-3']} 100%)`;
    document.body.style.backgroundAttachment = 'fixed';

    // Save to localStorage
    localStorage.setItem('quicknotes-theme', themeKey);
}

// Create theme selector UI
function createThemeSelector() {
    const currentTheme = getCurrentTheme();
    const currentThemeData = THEMES[currentTheme];

    const selectorHTML = `
        <div class="theme-selector">
            <button class="theme-toggle" onclick="toggleThemeMenu()" aria-label="Change theme">
                <span class="theme-icon">${currentThemeData.icon}</span>
            </button>
            <div class="theme-menu" id="themeMenu">
                <div class="theme-menu-header">Choose Theme</div>
                <div class="theme-options">
                    ${Object.entries(THEMES).map(([key, theme]) => `
                        <button class="theme-option ${key === currentTheme ? 'active' : ''}"
                                onclick="selectTheme('${key}')"
                                data-theme="${key}">
                            <span class="theme-option-icon">${theme.icon}</span>
                            <span class="theme-option-name">${theme.name}</span>
                            ${key === currentTheme ? '<span class="theme-option-check">✓</span>' : ''}
                        </button>
                    `).join('')}
                </div>
            </div>
        </div>
    `;

    return selectorHTML;
}

// Toggle theme menu
function toggleThemeMenu() {
    const menu = document.getElementById('themeMenu');
    menu.classList.toggle('show');
}

// Select a theme
function selectTheme(themeKey) {
    applyTheme(themeKey);

    // Update UI
    const currentThemeData = THEMES[themeKey];
    document.querySelector('.theme-icon').textContent = currentThemeData.icon;

    // Update active state
    document.querySelectorAll('.theme-option').forEach(opt => {
        const isActive = opt.dataset.theme === themeKey;
        opt.classList.toggle('active', isActive);

        // Update checkmark
        const existingCheck = opt.querySelector('.theme-option-check');
        if (isActive && !existingCheck) {
            opt.innerHTML += '<span class="theme-option-check">✓</span>';
        } else if (!isActive && existingCheck) {
            existingCheck.remove();
        }
    });

    // Close menu
    toggleThemeMenu();
}

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    const menu = document.getElementById('themeMenu');
    const selector = document.querySelector('.theme-selector');
    if (menu && selector && !selector.contains(e.target)) {
        menu.classList.remove('show');
    }
});

// Initialize theme on page load
document.addEventListener('DOMContentLoaded', () => {
    applyTheme(getCurrentTheme());
});
