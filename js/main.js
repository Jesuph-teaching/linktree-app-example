// Main Application Logic
class LinktreeApp {
  constructor() {
    this.currentCategory = 'all';
    this.isLoading = true;
    this.animationDelay = 100;
    this.elements = {};
    
    this.init();
  }

  init() {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this.setup());
    } else {
      this.setup();
    }
  }

  setup() {
    try {
      // Get DOM elements
      this.cacheElements();
      
      // Initialize the application
      this.loadProfile();
      this.loadCategories();
      this.loadLinks();
      this.setupEventListeners();
      this.hideLoadingOverlay();
      
      console.log('Linktree app initialized successfully');
      
    } catch (error) {
      console.error('Error initializing app:', error);
      this.showError('Failed to initialize application');
    }
  }

  cacheElements() {
    this.elements = {
      // Profile elements
      profileAvatar: document.getElementById('profileAvatar'),
      profileName: document.getElementById('profileName'),
      profileTitle: document.getElementById('profileTitle'),
      profileBio: document.getElementById('profileBio'),
      profileLocation: document.getElementById('profileLocation'),
      
      // Navigation and content
      categoryFilter: document.getElementById('categoryFilter'),
      linksContainer: document.getElementById('linksContainer'),
      
      // Analytics
      analyticsSection: document.getElementById('analyticsSection'),
      analyticsGrid: document.getElementById('analyticsGrid'),
      analyticsToggle: document.getElementById('analyticsToggle'),
      
      // UI elements
      loadingOverlay: document.getElementById('loadingOverlay')
    };

    // Check if all required elements exist
    const missingElements = Object.entries(this.elements)
      .filter(([key, element]) => !element)
      .map(([key]) => key);

    if (missingElements.length > 0) {
      console.warn('Missing DOM elements:', missingElements);
    }
  }

  loadProfile() {
    if (!profileData) {
      console.error('Profile data not available');
      return;
    }

    try {
      // Load profile information
      if (this.elements.profileName) {
        this.elements.profileName.textContent = profileData.name;
      }
      
      if (this.elements.profileTitle) {
        this.elements.profileTitle.textContent = profileData.title;
      }
      
      if (this.elements.profileBio) {
        this.elements.profileBio.textContent = profileData.bio;
      }
      
      if (this.elements.profileLocation && profileData.location) {
        const locationSpan = this.elements.profileLocation.querySelector('span');
        if (locationSpan) {
          locationSpan.textContent = profileData.location;
        }
      }
      
      // Load profile avatar with error handling
      if (this.elements.profileAvatar) {
        this.elements.profileAvatar.onerror = () => {
          // Fallback to a placeholder or default avatar
          this.elements.profileAvatar.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTIwIiBoZWlnaHQ9IjEyMCIgdmlld0JveD0iMCAwIDEyMCAxMjAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxMjAiIGhlaWdodD0iMTIwIiByeD0iNjAiIGZpbGw9IiM2NjdlZWEiLz4KPHN2ZyB4PSIzMCIgeT0iMzAiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJ3aGl0ZSI+CjxwYXRoIGQ9Ik0xMiAyQzEzLjEgMiAxNCAxMCAxNC4wMSAxMUMxNCAxMiAxMyAxNCAxMiAxNFMxMCAxMiAxMCAxMUMxMC4wMSAxMCAxMSAyIDEyIDJaTTIxIDlWN0wxOSA1TDEzLjUgMTAuNUMxMy4xIDEwLjcgMTIuNiAxMC43IDEyLjIgMTAuNUw2LjUgNUw0IDdWOUw2LjUgN0wxMiAxMS41TDE3LjUgN0wyMSA5Wk0xMiAyMEMxNS4xIDE3IDEzIDEyIDEzIDEyUzEwLjkgMTcgMTIgMjBaIi8+Cjwvc3ZnPgo8L3N2Zz4=';
        };
        
        this.elements.profileAvatar.src = profileData.avatar;
        this.elements.profileAvatar.alt = `${profileData.name} profile picture`;
      }
      
    } catch (error) {
      console.error('Error loading profile:', error);
    }
  }

  loadCategories() {
    if (!categoriesData || !this.elements.categoryFilter) {
      console.error('Categories data or filter element not available');
      return;
    }

    try {
      this.elements.categoryFilter.innerHTML = '';
      
      categoriesData.forEach(category => {
        if (!category.active) return;
        
        const button = document.createElement('button');
        button.className = `category-btn ${category.id === 'all' ? 'active' : ''}`;
        button.setAttribute('data-category', category.id);
        button.setAttribute('aria-label', `Filter by ${category.name}`);
        button.innerHTML = `
          <i class="${category.icon}"></i>
          <span>${category.name}</span>
        `;
        
        this.elements.categoryFilter.appendChild(button);
      });
      
    } catch (error) {
      console.error('Error loading categories:', error);
    }
  }

  loadLinks(category = 'all') {
    if (!linksData || !this.elements.linksContainer) {
      console.error('Links data or container not available');
      return;
    }

    try {
      const filteredLinks = dataUtils.getLinksByCategory(category);
      this.elements.linksContainer.innerHTML = '';
      
      if (filteredLinks.length === 0) {
        this.showEmptyState(category);
        return;
      }

      filteredLinks.forEach((link, index) => {
        const linkCard = this.createLinkCard(link, index);
        this.elements.linksContainer.appendChild(linkCard);
      });
      
    } catch (error) {
      console.error('Error loading links:', error);
    }
  }

  createLinkCard(link, index) {
    const card = document.createElement('a');
    card.className = 'link-card animate-fade-in-up';
    card.href = link.url;
    card.setAttribute('data-link-id', link.id);
    card.setAttribute('aria-label', `${link.title}: ${link.subtitle}`);
    card.style.animationDelay = `${index * this.animationDelay}ms`;
    
    // Set target based on URL type
    if (link.url.startsWith('http') || link.url.startsWith('//')) {
      card.target = '_blank';
      card.rel = 'noopener noreferrer';
    }
    
    // Validate URL
    if (!dataUtils.isValidUrl(link.url)) {
      console.warn('Invalid URL for link:', link.id, link.url);
      card.href = '#';
      card.addEventListener('click', (e) => e.preventDefault());
    }

    card.innerHTML = `
      <div class="link-icon" style="background: ${link.brandColor}">
        <i class="${link.icon}"></i>
      </div>
      <div class="link-content">
        <h3 class="link-title">${dataUtils.sanitizeHtml(link.title)}</h3>
        <p class="link-subtitle">${dataUtils.sanitizeHtml(link.subtitle)}</p>
      </div>
      <i class="fas fa-chevron-right link-arrow"></i>
      ${link.clicks > 0 ? `<span class="link-clicks">${link.clicks}</span>` : ''}
    `;

    return card;
  }

  showEmptyState(category) {
    const emptyState = document.createElement('div');
    emptyState.className = 'empty-state';
    emptyState.innerHTML = `
      <i class="fas fa-link" style="font-size: 3rem; color: var(--text-muted); margin-bottom: 1rem;"></i>
      <h3>No links found</h3>
      <p>No links available in the "${category}" category.</p>
    `;
    
    this.elements.linksContainer.appendChild(emptyState);
  }

  setupEventListeners() {
    // Category filter clicks
    if (this.elements.categoryFilter) {
      this.elements.categoryFilter.addEventListener('click', (e) => {
        if (e.target.closest('.category-btn')) {
          const button = e.target.closest('.category-btn');
          const category = button.getAttribute('data-category');
          this.filterByCategory(category);
        }
      });
    }

    // Link clicks for analytics
    if (this.elements.linksContainer) {
      this.elements.linksContainer.addEventListener('click', (e) => {
        const linkCard = e.target.closest('.link-card');
        if (linkCard) {
          const linkId = linkCard.getAttribute('data-link-id');
          this.trackLinkClick(linkId);
        }
      });
    }

    // Analytics toggle
    if (this.elements.analyticsToggle) {
      this.elements.analyticsToggle.addEventListener('click', () => {
        this.toggleAnalytics();
      });
    }

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.isAnalyticsVisible()) {
        this.hideAnalytics();
      }
    });

    // Theme change listener
    document.addEventListener('themeChanged', (e) => {
      this.onThemeChange(e.detail.theme);
    });
  }

  filterByCategory(category) {
    this.currentCategory = category;
    
    // Update active category button
    const categoryButtons = this.elements.categoryFilter.querySelectorAll('.category-btn');
    categoryButtons.forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-category') === category);
    });
    
    // Load filtered links
    this.loadLinks(category);
    
    // Smooth scroll to links
    this.elements.linksContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  trackLinkClick(linkId) {
    if (!linkId) return;
    
    try {
      const newCount = dataUtils.updateLinkClicks(linkId);
      
      // Update the displayed click count
      const linkCard = document.querySelector(`[data-link-id="${linkId}"]`);
      if (linkCard) {
        let clicksElement = linkCard.querySelector('.link-clicks');
        if (clicksElement) {
          clicksElement.textContent = newCount;
        } else if (newCount > 0) {
          clicksElement = document.createElement('span');
          clicksElement.className = 'link-clicks';
          clicksElement.textContent = newCount;
          linkCard.appendChild(clicksElement);
        }
      }
      
      // Update analytics if visible
      if (this.isAnalyticsVisible()) {
        this.updateAnalytics();
      }
      
    } catch (error) {
      console.error('Error tracking link click:', error);
    }
  }

  toggleAnalytics() {
    const isVisible = this.isAnalyticsVisible();
    
    if (isVisible) {
      this.hideAnalytics();
    } else {
      this.showAnalytics();
    }
  }

  showAnalytics() {
    if (!this.elements.analyticsSection) return;
    
    this.updateAnalytics();
    this.elements.analyticsSection.style.display = 'block';
    this.elements.analyticsSection.scrollIntoView({ behavior: 'smooth' });
    
    if (this.elements.analyticsToggle) {
      const icon = this.elements.analyticsToggle.querySelector('i');
      if (icon) icon.className = 'fas fa-chart-line';
      this.elements.analyticsToggle.innerHTML = '<i class="fas fa-chart-line"></i> Hide Analytics';
    }
  }

  hideAnalytics() {
    if (!this.elements.analyticsSection) return;
    
    this.elements.analyticsSection.style.display = 'none';
    
    if (this.elements.analyticsToggle) {
      this.elements.analyticsToggle.innerHTML = '<i class="fas fa-chart-bar"></i> View Analytics';
    }
  }

  isAnalyticsVisible() {
    return this.elements.analyticsSection && 
           this.elements.analyticsSection.style.display !== 'none';
  }

  updateAnalytics() {
    if (!this.elements.analyticsGrid) return;
    
    try {
      const analytics = dataUtils.getAnalyticsData();
      
      this.elements.analyticsGrid.innerHTML = `
        <div class="analytics-item">
          <div class="analytics-number">${analytics.totalClicks}</div>
          <div class="analytics-label">Total Clicks</div>
        </div>
        <div class="analytics-item">
          <div class="analytics-number">${analytics.totalLinks}</div>
          <div class="analytics-label">Active Links</div>
        </div>
        <div class="analytics-item">
          <div class="analytics-number">${analytics.clicksThisWeek}</div>
          <div class="analytics-label">This Week</div>
        </div>
        <div class="analytics-item">
          <div class="analytics-number">${analytics.averageClicks}</div>
          <div class="analytics-label">Avg Clicks</div>
        </div>
        <div class="analytics-item">
          <div class="analytics-number">${analytics.categories}</div>
          <div class="analytics-label">Categories</div>
        </div>
      `;
      
    } catch (error) {
      console.error('Error updating analytics:', error);
    }
  }

  hideLoadingOverlay() {
    if (this.elements.loadingOverlay) {
      setTimeout(() => {
        this.elements.loadingOverlay.classList.add('hidden');
        this.isLoading = false;
      }, 1000);
    }
  }

  showError(message) {
    console.error(message);
    
    // You could implement a toast notification or error modal here
    if (this.elements.loadingOverlay) {
      this.elements.loadingOverlay.innerHTML = `
        <div class="error-message">
          <i class="fas fa-exclamation-triangle" style="font-size: 3rem; color: #ef4444; margin-bottom: 1rem;"></i>
          <h3>Error</h3>
          <p>${message}</p>
          <button onclick="location.reload()" style="margin-top: 1rem; padding: 0.5rem 1rem; background: var(--accent-primary); color: white; border: none; border-radius: 0.5rem; cursor: pointer;">
            Retry
          </button>
        </div>
      `;
    }
  }

  onThemeChange(theme) {
    // Handle any theme-specific changes
    console.log('Theme changed to:', theme);
    
    // Update meta theme color for mobile browsers
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
      metaThemeColor.content = theme === 'dark' ? '#0f172a' : '#ffffff';
    }
  }

  // Public API methods
  getCurrentCategory() {
    return this.currentCategory;
  }

  refreshLinks() {
    this.loadLinks(this.currentCategory);
  }

  exportData() {
    return dataUtils.exportData();
  }
}

// Initialize the application
const app = new LinktreeApp();

// Expose app globally for debugging
if (typeof window !== 'undefined') {
  window.linktreeApp = app;
}

// Service Worker registration for PWA features (optional)
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    // You can register a service worker here for offline functionality
    console.log('Service Worker support detected');
  });
}