// Theme Management
class ThemeManager {
  constructor() {
    this.currentTheme = 'light';
    this.themeToggleBtn = null;
    this.themeIcon = null;
    this.body = document.body;
    this.transitionDuration = 300;
    
    this.init();
  }

  init() {
    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this.setup());
    } else {
      this.setup();
    }
  }

  setup() {
    // Get theme elements
    this.themeToggleBtn = document.getElementById('themeToggle');
    this.themeIcon = document.getElementById('themeIcon');

    if (!this.themeToggleBtn || !this.themeIcon) {
      console.warn('Theme toggle elements not found');
      return;
    }

    // Load saved theme
    this.loadTheme();

    // Set up event listeners
    this.setupEventListeners();

    // Apply initial theme
    this.applyTheme(this.currentTheme, false);

    console.log('Theme manager initialized');
  }

  setupEventListeners() {
    // Theme toggle button click
    this.themeToggleBtn.addEventListener('click', () => {
      this.toggleTheme();
    });

    // Keyboard support
    this.themeToggleBtn.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        this.toggleTheme();
      }
    });

    // Listen for system theme changes
    if (window.matchMedia) {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      mediaQuery.addListener((e) => {
        if (!localStorage.getItem('themePreference')) {
          this.setTheme(e.matches ? 'dark' : 'light', true);
        }
      });
    }
  }

  toggleTheme() {
    const newTheme = this.currentTheme === 'light' ? 'dark' : 'light';
    this.setTheme(newTheme, true);
    
    // Add click animation
    this.themeToggleBtn.style.transform = 'scale(0.95)';
    setTimeout(() => {
      this.themeToggleBtn.style.transform = '';
    }, 150);
  }

  setTheme(theme, savePreference = false, animate = true) {
    if (theme !== 'light' && theme !== 'dark') {
      console.warn('Invalid theme:', theme);
      return;
    }

    this.currentTheme = theme;

    // Apply theme with animation
    this.applyTheme(theme, animate);

    // Save preference if requested
    if (savePreference) {
      this.saveTheme(theme);
    }

    // Trigger custom event
    this.dispatchThemeChangeEvent(theme);
  }

  applyTheme(theme, animate = true) {
    // Add transition class for smooth animation
    if (animate) {
      this.body.classList.add('theme-transition');
      
      // Remove transition class after animation
      setTimeout(() => {
        this.body.classList.remove('theme-transition');
      }, this.transitionDuration);
    }

    // Apply theme to document
    document.documentElement.setAttribute('data-theme', theme);
    this.body.classList.toggle('dark-theme', theme === 'dark');

    // Update theme icon
    this.updateThemeIcon(theme);

    // Update meta theme-color for mobile browsers
    this.updateMetaThemeColor(theme);

    console.log('Theme applied:', theme);
  }

  updateThemeIcon(theme) {
    if (!this.themeIcon) return;

    // Animate icon change
    this.themeIcon.style.transform = 'rotate(180deg) scale(0.8)';
    
    setTimeout(() => {
      if (theme === 'dark') {
        this.themeIcon.className = 'fas fa-sun';
        this.themeToggleBtn.setAttribute('aria-label', 'Switch to light mode');
      } else {
        this.themeIcon.className = 'fas fa-moon';
        this.themeToggleBtn.setAttribute('aria-label', 'Switch to dark mode');
      }
      
      this.themeIcon.style.transform = '';
    }, this.transitionDuration / 2);
  }

  updateMetaThemeColor(theme) {
    let metaThemeColor = document.querySelector('meta[name="theme-color"]');
    
    if (!metaThemeColor) {
      metaThemeColor = document.createElement('meta');
      metaThemeColor.name = 'theme-color';
      document.head.appendChild(metaThemeColor);
    }

    const colors = {
      light: '#ffffff',
      dark: '#0f172a'
    };

    metaThemeColor.content = colors[theme];
  }

  loadTheme() {
    try {
      // First, check for saved preference
      const savedTheme = localStorage.getItem('themePreference');
      
      if (savedTheme && (savedTheme === 'light' || savedTheme === 'dark')) {
        this.currentTheme = savedTheme;
        return;
      }

      // Fall back to system preference
      if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        this.currentTheme = 'dark';
      } else {
        this.currentTheme = 'light';
      }
      
    } catch (error) {
      console.warn('Could not load theme preference:', error);
      this.currentTheme = 'light';
    }
  }

  saveTheme(theme) {
    try {
      localStorage.setItem('themePreference', theme);
      
      // Also update profile data if available
      if (typeof profileData !== 'undefined') {
        profileData.theme = theme;
      }
      
    } catch (error) {
      console.warn('Could not save theme preference:', error);
    }
  }

  getTheme() {
    return this.currentTheme;
  }

  dispatchThemeChangeEvent(theme) {
    const event = new CustomEvent('themeChanged', {
      detail: { theme, timestamp: Date.now() }
    });
    
    document.dispatchEvent(event);
  }

  // Auto theme based on time of day
  enableAutoTheme() {
    const hour = new Date().getHours();
    const autoTheme = (hour >= 18 || hour <= 6) ? 'dark' : 'light';
    
    if (!localStorage.getItem('themePreference')) {
      this.setTheme(autoTheme, false, true);
    }
  }

  // Get theme preferences
  getThemePreferences() {
    return {
      current: this.currentTheme,
      saved: localStorage.getItem('themePreference'),
      system: window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light',
      supportsSystem: !!(window.matchMedia)
    };
  }

  // Reset theme to system default
  resetToSystemTheme() {
    localStorage.removeItem('themePreference');
    const systemTheme = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    this.setTheme(systemTheme, false, true);
  }
}

// Initialize theme manager
const themeManager = new ThemeManager();

// Expose theme manager globally for debugging
if (typeof window !== 'undefined') {
  window.themeManager = themeManager;
}

// Listen for theme change events
document.addEventListener('themeChanged', (e) => {
  console.log('Theme changed to:', e.detail.theme);
  
  // You can add additional theme change handlers here
  // For example, updating analytics, triggering animations, etc.
});

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = ThemeManager;
}