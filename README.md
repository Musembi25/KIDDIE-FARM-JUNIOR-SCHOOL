# 🌱 Kiddie Farm Junior School Website

A fully responsive, interactive, and kid-friendly website for Kiddie Farm Junior School. Built with HTML5, CSS3, and JavaScript.

## ✨ Features

- **Fully Responsive Design** - Works perfectly on phones, tablets, laptops, and desktops
- **Kid-Friendly Design** - Bright colors, playful fonts, rounded shapes, and fun animations
- **Interactive Elements** - Image lightbox, animated counters, scroll animations, hover effects
- **Smooth Animations** - Floating elements, bouncing icons, fade-ins, smooth scrolling
- **Modern UI/UX** - Clean design with intuitive navigation and user-friendly interface
- **Form Validation** - JavaScript-powered form validation for inquiries and contact forms
- **Loading Screen** - Animated splash screen with school logo
- **Sticky Navigation** - Navigation bar that stays visible while scrolling
- **SEO Optimized** - Comprehensive meta tags, Schema.org markup, Open Graph, and Twitter Cards
- **Social Media Integration** - Instagram feed integration for school activities
- **PWA Ready** - Progressive Web App with offline support and installable features
- **Dark Mode** - Kid-friendly dark mode toggle with persistent preferences

## 📁 Project Structure

```
KIDDIE FARM JUNIOR SCHOOL/
│
├── index.html          # Main HTML file with all sections
├── css/
│   └── style.css       # All styles, animations, and responsive design
├── js/
│   └── script.js       # JavaScript for interactivity and animations
├── images/             # Placeholder for school images (add your own)
├── assets/             # Placeholder for additional assets
├── manifest.json       # PWA manifest file
├── sw.js               # Service worker for PWA functionality
├── robots.txt          # Search engine crawler instructions
├── sitemap.xml         # XML sitemap for SEO
├── 22.png              # School logo
├── 99.png              # Background image
└── README.md           # This file
```

## 🚀 Setup Instructions

### For Beginners:

1. **Download/Extract Files**
   - Make sure all files are in the same folder structure as shown above
   - Keep `index.html` in the main folder
   - Keep `style.css` in the `css` folder
   - Keep `script.js` in the `js` folder

2. **Open the Website**
   - Simply double-click on `index.html` to open it in your web browser
   - Or right-click and select "Open with" and choose your preferred browser (Chrome, Firefox, Edge, etc.)

3. **View the Website**
   - The website will load with a fun animated loading screen
   - You can navigate through all sections using the menu at the top
   - All features are ready to use!

### For Advanced Users:

1. **Using a Local Server (Recommended)**
   - Install a local server like [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) for VS Code
   - Or use Python's built-in server:
     ```bash
     python -m http.server 8000
     ```
   - Then open `http://localhost:8000` in your browser

2. **Customization**
   - Edit `css/style.css` to change colors, fonts, and styles
   - Edit `js/script.js` to modify interactive features
   - Edit `index.html` to change content and structure

## 🎨 Customization Guide

### Changing Colors

Open `css/style.css` and look for the `:root` section at the top. You'll find color variables like:

```css
--primary-color: #FF6B9D;
--secondary-color: #4ECDC4;
--accent-color: #FFE66D;
```

Change these values to your preferred colors!

### Adding Your Own Images

1. Place your images in the `images/` folder
2. In `index.html`, find the image tags (like in the gallery section)
3. Replace the image URLs with your image paths:
   ```html
   <img src="images/your-image.jpg" alt="Description">
   ```

### Updating Content

- Open `index.html` in any text editor
- Find the section you want to edit
- Change the text between the HTML tags
- Save and refresh your browser

## 📱 Sections Included

1. **Home** - Hero section with animated logo and call-to-action buttons
2. **About Us** - School story, mission, values, and interactive timeline
3. **Programs** - Information about Nursery through Grade 6
4. **Gallery** - Image grid with lightbox preview
5. **Admissions** - Requirements, enrollment steps, and inquiry form
6. **Teachers** - Staff profile cards with hover animations
7. **Events & News** - Upcoming events with countdown timer and news updates
8. **Contact** - Contact form, map, and social media links

## 🛠️ Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with Flexbox and Grid
- **JavaScript (ES6+)** - Interactive features and animations
- **AOS.js** - Scroll animation library (loaded via CDN)
- **Font Awesome** - Icons (loaded via CDN)
- **Google Fonts** - Custom fonts (Fredoka One, Comic Neue, Nunito)

## 🌐 Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🔍 SEO & Web Presence

### SEO Features Included:
- **Meta Tags**: Comprehensive meta descriptions, keywords, and author information
- **Schema.org Markup**: Structured data for Organization, School, Events, and LocalBusiness
- **Open Graph Tags**: Optimized for Facebook and social media sharing
- **Twitter Cards**: Enhanced Twitter sharing with rich previews
- **Sitemap.xml**: XML sitemap for search engine indexing
- **Robots.txt**: Search engine crawler instructions
- **Canonical URLs**: Prevents duplicate content issues
- **Geo-location Tags**: Location-based SEO optimization

### Social Media Integration:
- **Instagram Feed**: Display school activities and updates
- **Social Sharing**: Optimized meta tags for all major platforms
- **Social Links**: Integrated social media icons and links

### SEO Best Practices:
1. **Update Meta Tags**: Customize meta descriptions and keywords in `index.html`
2. **Update Schema Data**: Modify Schema.org JSON-LD with your actual school information
3. **Update URLs**: Replace placeholder URLs (kiddiefarm.ac.ke) with your actual domain
4. **Google Search Console**: Submit your sitemap to Google Search Console
5. **Analytics**: Add Google Analytics or other tracking tools
6. **Instagram API**: Set up Instagram Basic Display API for live feed (see `js/script.js`)

### Setting Up Instagram Feed:
1. Create a Facebook App and get Instagram Basic Display API access
2. Get an access token
3. Update `INSTAGRAM_API_URL` and `ACCESS_TOKEN` in `js/script.js`
4. Uncomment the Instagram feed fetching code

## 📝 Notes

- The website uses placeholder images from Unsplash. Replace them with your own school photos.
- The Google Map embed uses a placeholder location. Update it with your school's actual address.
- Form submissions are currently simulated. To make them functional, you'll need to add a backend server.
- All external libraries (AOS, Font Awesome) are loaded via CDN, so an internet connection is required.
- **SEO URLs**: Update all URLs in meta tags, schema markup, sitemap.xml, and robots.txt with your actual domain.
- **Instagram Feed**: Currently shows placeholder images. Set up Instagram API for live feed (instructions in code comments).

## 🎯 Features Breakdown

### Animations
- Loading screen with animated logo
- Floating clouds and balloons in hero section
- Twinkling stars
- Bouncing buttons and icons
- Scroll-triggered animations
- Hover effects on cards and buttons
- Smooth page transitions

### Interactive Elements
- Image lightbox gallery
- Countdown timer for events
- Form validation
- Newsletter subscription
- Smooth scrolling navigation
- Back to top button
- Responsive hamburger menu

### Responsive Design
- Mobile-first approach
- Breakpoints for phones, tablets, and desktops
- Flexible grid layouts
- Touch-friendly buttons and navigation

## 📞 Support

If you need help customizing the website:
1. Check the code comments in each file
2. Refer to the customization guide above
3. Make sure all file paths are correct
4. Ensure you have an internet connection (for CDN resources)

## 📄 License

This website template is created for Kiddie Farm Junior School. Feel free to customize it for your needs!

---

**Made with ❤️ for bright minds at Kiddie Farm Junior School! 🌱**

