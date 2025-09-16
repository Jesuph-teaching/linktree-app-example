// Profile Data Object
const profileData = {
  name: "Alex Johnson",
  title: "Full Stack Developer",
  bio: "Passionate about creating beautiful web experiences and sharing knowledge with the community.",
  location: "San Francisco, CA",
  avatar: "assets/images/profile-avatar.jpg",
  theme: "light"
};

// Links Data Array
const linksData = [
  {
    id: "github",
    title: "GitHub",
    subtitle: "Check out my code repositories",
    url: "https://github.com/alexjohnson",
    icon: "fab fa-github",
    category: "Professional",
    brandColor: "#333333",
    active: true,
    clicks: 0
  },
  {
    id: "linkedin",
    title: "LinkedIn",
    subtitle: "Connect with me professionally",
    url: "https://linkedin.com/in/alexjohnson",
    icon: "fab fa-linkedin",
    category: "Professional",
    brandColor: "#0077B5",
    active: true,
    clicks: 0
  },
  {
    id: "twitter",
    title: "Twitter",
    subtitle: "Follow for tech updates and thoughts",
    url: "https://twitter.com/alexjohnson",
    icon: "fab fa-twitter",
    category: "Social",
    brandColor: "#1DA1F2",
    active: true,
    clicks: 0
  },
  {
    id: "portfolio",
    title: "Portfolio Website",
    subtitle: "View my latest projects and work",
    url: "https://alexjohnson.dev",
    icon: "fas fa-globe",
    category: "Portfolio",
    brandColor: "#667eea",
    active: true,
    clicks: 0
  },
  {
    id: "blog",
    title: "Tech Blog",
    subtitle: "Read my articles on web development",
    url: "https://blog.alexjohnson.dev",
    icon: "fas fa-pen-fancy",
    category: "Content",
    brandColor: "#764ba2",
    active: true,
    clicks: 0
  },
  {
    id: "youtube",
    title: "YouTube Channel",
    subtitle: "Watch coding tutorials and tips",
    url: "https://youtube.com/@alexjohnson",
    icon: "fab fa-youtube",
    category: "Content",
    brandColor: "#FF0000",
    active: true,
    clicks: 0
  },
  {
    id: "instagram",
    title: "Instagram",
    subtitle: "Behind the scenes content",
    url: "https://instagram.com/alexjohnson.dev",
    icon: "fab fa-instagram",
    category: "Social",
    brandColor: "#E4405F",
    active: true,
    clicks: 0
  },
  {
    id: "discord",
    title: "Discord Server",
    subtitle: "Join our developer community",
    url: "https://discord.gg/alexjohnson",
    icon: "fab fa-discord",
    category: "Support",
    brandColor: "#7289DA",
    active: true,
    clicks: 0
  },
  {
    id: "email",
    title: "Email Me",
    subtitle: "Get in touch directly",
    url: "mailto:hello@alexjohnson.dev",
    icon: "fas fa-envelope",
    category: "Professional",
    brandColor: "#34D399",
    active: true,
    clicks: 0
  },
  {
    id: "resume",
    title: "Download Resume",
    subtitle: "View my CV and experience",
    url: "#resume",
    icon: "fas fa-file-download",
    category: "Professional",
    brandColor: "#F59E0B",
    active: true,
    clicks: 0
  },
  {
    id: "newsletter",
    title: "Newsletter",
    subtitle: "Subscribe for weekly updates",
    url: "https://newsletter.alexjohnson.dev",
    icon: "fas fa-newspaper",
    category: "Content",
    brandColor: "#8B5CF6",
    active: true,
    clicks: 0
  },
  {
    id: "podcast",
    title: "Podcast",
    subtitle: "Listen to tech discussions",
    url: "https://podcast.alexjohnson.dev",
    icon: "fas fa-podcast",
    category: "Content",
    brandColor: "#EF4444",
    active: true,
    clicks: 0
  }
];

// Categories Array
const categoriesData = [
  {
    id: "all",
    name: "All",
    icon: "fas fa-th",
    active: true
  },
  {
    id: "professional",
    name: "Professional",
    icon: "fas fa-briefcase",
    active: true
  },
  {
    id: "social",
    name: "Social",
    icon: "fas fa-users",
    active: true
  },
  {
    id: "portfolio",
    name: "Portfolio",
    icon: "fas fa-folder-open",
    active: true
  },
  {
    id: "content",
    name: "Content",
    icon: "fas fa-pen",
    active: true
  },
  {
    id: "support",
    name: "Support",
    icon: "fas fa-headset",
    active: true
  }
];

// Default Theme Settings
const themeSettings = {
  light: {
    primary: "#ffffff",
    secondary: "#f8fafc",
    text: "#1a202c",
    accent: "#667eea"
  },
  dark: {
    primary: "#0f172a",
    secondary: "#1e293b",
    text: "#f1f5f9",
    accent: "#667eea"
  }
};

// Utility Functions
const dataUtils = {
  // Get active links only
  getActiveLinks: () => {
    return linksData.filter(link => link.active);
  },

  // Get links by category
  getLinksByCategory: (category) => {
    if (category === 'all') {
      return linksData.filter(link => link.active);
    }
    return linksData.filter(link => 
      link.active && link.category.toLowerCase() === category.toLowerCase()
    );
  },

  // Get active categories
  getActiveCategories: () => {
    return categoriesData.filter(category => category.active);
  },

  // Update link click count
  updateLinkClicks: (linkId) => {
    const link = linksData.find(link => link.id === linkId);
    if (link) {
      link.clicks += 1;
      // Save to localStorage
      const storedClicks = JSON.parse(localStorage.getItem('linkClicks') || '{}');
      storedClicks[linkId] = link.clicks;
      localStorage.setItem('linkClicks', JSON.stringify(storedClicks));
      return link.clicks;
    }
    return 0;
  },

  // Load click counts from localStorage
  loadClickCounts: () => {
    try {
      const storedClicks = JSON.parse(localStorage.getItem('linkClicks') || '{}');
      linksData.forEach(link => {
        if (storedClicks[link.id]) {
          link.clicks = storedClicks[link.id];
        }
      });
    } catch (error) {
      console.warn('Could not load click counts from localStorage:', error);
    }
  },

  // Get total clicks
  getTotalClicks: () => {
    return linksData.reduce((total, link) => total + link.clicks, 0);
  },

  // Get most clicked link
  getMostClickedLink: () => {
    return linksData.reduce((prev, current) => 
      (prev.clicks > current.clicks) ? prev : current
    );
  },

  // Get analytics data
  getAnalyticsData: () => {
    const totalClicks = dataUtils.getTotalClicks();
    const totalLinks = linksData.filter(link => link.active).length;
    const mostClicked = dataUtils.getMostClickedLink();
    const categories = [...new Set(linksData.map(link => link.category))].length;

    return {
      totalClicks,
      totalLinks,
      mostClicked: mostClicked.title,
      categories,
      clicksThisWeek: dataUtils.getClicksThisWeek(),
      averageClicks: totalLinks > 0 ? Math.round(totalClicks / totalLinks) : 0
    };
  },

  // Get clicks this week (mock implementation)
  getClicksThisWeek: () => {
    // In a real app, you'd track timestamps
    // For demo purposes, return a percentage of total clicks
    return Math.round(dataUtils.getTotalClicks() * 0.3);
  },

  // Validate URL
  isValidUrl: (url) => {
    try {
      new URL(url);
      return true;
    } catch {
      return url.startsWith('mailto:') || url.startsWith('tel:') || url.startsWith('#');
    }
  },

  // Sanitize HTML
  sanitizeHtml: (text) => {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  },

  // Save theme preference
  saveThemePreference: (theme) => {
    try {
      localStorage.setItem('themePreference', theme);
      profileData.theme = theme;
    } catch (error) {
      console.warn('Could not save theme preference:', error);
    }
  },

  // Load theme preference
  loadThemePreference: () => {
    try {
      const savedTheme = localStorage.getItem('themePreference');
      if (savedTheme && (savedTheme === 'light' || savedTheme === 'dark')) {
        profileData.theme = savedTheme;
        return savedTheme;
      }
    } catch (error) {
      console.warn('Could not load theme preference:', error);
    }
    return profileData.theme;
  },

  // Export data for backup
  exportData: () => {
    return {
      profile: profileData,
      links: linksData,
      categories: categoriesData,
      exported: new Date().toISOString()
    };
  },

  // Search links
  searchLinks: (query) => {
    const searchTerm = query.toLowerCase();
    return linksData.filter(link => 
      link.active && (
        link.title.toLowerCase().includes(searchTerm) ||
        link.subtitle.toLowerCase().includes(searchTerm) ||
        link.category.toLowerCase().includes(searchTerm)
      )
    );
  }
};

// Initialize data on load
document.addEventListener('DOMContentLoaded', () => {
  // Load saved click counts
  dataUtils.loadClickCounts();
  
  // Load theme preference
  dataUtils.loadThemePreference();
  
  console.log('Data initialized successfully');
});