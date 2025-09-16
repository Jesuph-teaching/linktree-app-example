# Linktree Application

A modern, responsive Linktree-like website built with vanilla HTML, CSS, and JavaScript. Features a clean design with dark/light mode support, click analytics, and smooth animations.

## Features

- 🎨 **Modern Design**: Clean, minimalist interface with glassmorphism effects
- 🌓 **Dark/Light Mode**: Toggle between themes with smooth transitions
- 📱 **Fully Responsive**: Works perfectly on all devices and screen sizes
- 📊 **Click Analytics**: Track and display link click statistics
- 🎯 **Category Filtering**: Organize links by categories (Professional, Social, etc.)
- ♿ **Accessibility**: ARIA labels, keyboard navigation, and screen reader support
- ⚡ **Performance**: Optimized animations and efficient DOM manipulation
- 🎭 **Animations**: Smooth CSS animations and micro-interactions

## Quick Start

1. Clone or download this repository
2. Open `index.html` in your web browser
3. Customize the content in `js/data.js`
4. Add your profile picture to `assets/images/`
5. Deploy to any static hosting service

## File Structure

```
linktree-app/
├── index.html              # Main HTML file
├── css/
│   ├── style.css          # Main styles and themes
│   ├── animations.css     # Animation keyframes and effects
│   └── responsive.css     # Mobile-first responsive design
├── js/
│   ├── main.js           # Main application logic
│   ├── data.js           # Profile and links data
│   └── theme.js          # Theme management
├── assets/
│   ├── images/           # Profile pictures and images
│   └── icons/            # Custom icons (if any)
├── favicon.ico           # Website favicon
└── README.md             # This file
```

## Customization

### Profile Information

Edit the `profileData` object in `js/data.js`:

```javascript
const profileData = {
  name: "Your Name",
  title: "Your Title",
  bio: "Your bio description",
  location: "Your Location",
  avatar: "assets/images/your-photo.jpg",
  theme: "light"
};
```

### Adding Links

Add new links to the `linksData` array in `js/data.js`:

```javascript
{
  id: "unique-id",
  title: "Link Title",
  subtitle: "Link description",
  url: "https://your-link.com",
  icon: "fab fa-platform", // Font Awesome icon
  category: "Category",
  brandColor: "#color-hex",
  active: true,
  clicks: 0
}
```

### Categories

Modify the `categoriesData` array to add/remove categories:

```javascript
{
  id: "category-id",
  name: "Category Name",
  icon: "fas fa-icon",
  active: true
}
```

## Deployment

This is a static website that can be deployed to any hosting service:

- **Netlify**: Drag and drop the folder
- **Vercel**: Connect your GitHub repository
- **GitHub Pages**: Push to a repository and enable Pages
- **Firebase Hosting**: Use Firebase CLI
- **Any web server**: Upload files to public directory

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Technologies Used

- **HTML5**: Semantic markup and accessibility
- **CSS3**: Modern features like Grid, Flexbox, Custom Properties
- **JavaScript ES6+**: Modern JavaScript with classes and modules
- **Font Awesome**: Icon library via CDN
- **localStorage**: Client-side data persistence

## Performance Features

- Efficient DOM manipulation
- CSS-based animations for smooth performance
- Lazy loading considerations
- Minimal JavaScript bundle
- Optimized images support

## Accessibility Features

- ARIA labels and roles
- Semantic HTML structure
- Keyboard navigation support
- Screen reader compatibility
- High contrast mode support
- Reduced motion preferences

## Analytics

The application includes simple click tracking:

- Click counts stored in localStorage
- Analytics dashboard with statistics
- Export functionality for data backup
- Privacy-focused (no external tracking)

## License

This project is open source and available under the MIT License.

## Contributing

Feel free to fork this project and submit pull requests for improvements.

## Support

For issues or questions, please open an issue in the repository.