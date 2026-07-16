# CUSTOMIZATION GUIDE

Complete guide to customize your professional portfolio website.

## Table of Contents
1. [Color Customization](#color-customization)
2. [Content Updates](#content-updates)
3. [Adding Projects](#adding-projects)
4. [Modifying Skills](#modifying-skills)
5. [Social Links](#social-links)
6. [Theme Settings](#theme-settings)
7. [SEO Configuration](#seo-configuration)
8. [Performance Optimization](#performance-optimization)

---

## Color Customization

### Update Primary Colors

Edit `style.css` to change the color scheme:

```css
:root {
    /* Main Brand Colors */
    --primary: #6366f1;           /* Indigo - main brand color */
    --primary-dark: #4f46e5;      /* Darker indigo */
    --primary-light: #818cf8;     /* Lighter indigo */
    --secondary: #ec4899;         /* Pink - accent */
    --accent: #f59e0b;            /* Amber - highlight */
    --success: #10b981;           /* Green - success state */
    --danger: #ef4444;            /* Red - error state */
}
```

### Recommended Color Palettes

#### Professional Blue
```css
--primary: #0066cc;
--secondary: #00ccff;
--accent: #ff9900;
```

#### Modern Purple
```css
--primary: #7c3aed;
--secondary: #db2777;
--accent: #fbbf24;
```

#### Dark Tech
```css
--primary: #3b82f6;
--secondary: #1e40af;
--accent: #10b981;
```

---

## Content Updates

### Update Hero Section

In `index.html`, modify the hero content:

```html
<h1 class="hero-title">
    I'm <span class="highlight">Your Name</span>
</h1>

<p class="hero-subtitle">
    Your professional introduction goes here.
</p>
```

### Update About Section

```html
<p class="about-intro">
    Your professional summary text here.
</p>

<p class="about-description">
    Your detailed bio here.
</p>
```

### Update Statistics

```html
<div class="stat-card">
    <div class="stat-number" data-target="50">0</div>
    <div class="stat-label">+ Projects</div>
</div>
```

Change the `data-target` value to update the counter.

---

## Adding Projects

### Add New Project Card

1. In `index.html`, find the projects section
2. Copy an existing project card
3. Modify the content:

```html
<div class="project-card" data-aos="fade-up">
    <div class="project-image">
        <div class="image-placeholder">
            <i class="fas fa-code"></i>
        </div>
        <div class="project-overlay">
            <a href="#" class="project-btn">
                <i class="fas fa-eye"></i> View Live
            </a>
        </div>
    </div>
    <div class="project-content">
        <h3>Your Project Name</h3>
        <p>Project description here.</p>
        <div class="project-tech">
            <span class="tech-tag">Technology1</span>
            <span class="tech-tag">Technology2</span>
        </div>
        <div class="project-links">
            <a href="#" class="project-link">
                <i class="fab fa-github"></i> GitHub
            </a>
            <a href="#" class="project-link">
                <i class="fas fa-external-link-alt"></i> Live Demo
            </a>
        </div>
    </div>
</div>
```

### Update Links

Replace `#` with your actual GitHub or live demo URLs:
- `href="https://github.com/yourname/project"`
- `href="https://your-project-demo.com"`

---

## Modifying Skills

### Update Skill Progress Bars

In the Skills section, modify:

```html
<div class="skill-item">
    <span class="skill-name">Your Skill</span>
    <div class="skill-bar">
        <div class="skill-progress" style="width: 85%"></div>
    </div>
</div>
```

Change the `width` percentage (0-100%).

### Add Skill Badges

```html
<div class="skill-badges">
    <span class="skill-badge">Your Skill 1</span>
    <span class="skill-badge">Your Skill 2</span>
    <span class="skill-badge">Your Skill 3</span>
</div>
```

---

## Social Links

### Update All Social Links

Replace placeholder URLs with your actual profiles:

```html
<!-- GitHub -->
<a href="https://github.com/yourname" target="_blank">

<!-- LinkedIn -->
<a href="https://linkedin.com/in/yourname" target="_blank">

<!-- Twitter -->
<a href="https://twitter.com/yourname" target="_blank">

<!-- WhatsApp -->
<a href="https://wa.me/yourphonenumber" target="_blank">

<!-- Email -->
<a href="mailto:your@email.com">
```

### Add New Social Link

1. Find the social-links section
2. Add a new link:

```html
<a href="https://your-platform.com/yourname" class="social-link" 
   target="_blank" rel="noopener noreferrer" title="Platform Name">
    <i class="fab fa-platform-name"></i>
</a>
```

Find icons at [Font Awesome Icons](https://fontawesome.com).

---

## Theme Settings

### Enable/Disable Features

Edit `js/main.js`:

```javascript
// Cursor follower
function setupCursorFollower() {
    const cursor = document.querySelector('.cursor');
    const cursorFollower = document.querySelector('.cursor-follower');
    
    // Set to null to disable
    if (!cursor || !cursorFollower) return;
    // ... rest of code
}
```

### Change Animation Duration

In `js/main.js`:

```javascript
AOS.init({
    duration: 800,      // Change this value (in milliseconds)
    easing: 'ease-in-out',
    once: false,
    mirror: true,
    offset: 100
});
```

### Update Typing Text

In `js/main.js`, modify the roles array:

```javascript
const roles = [
    "Your Role 1",
    "Your Role 2",
    "Your Role 3",
    "Your Role 4"
];
```

---

## SEO Configuration

### Update Meta Tags

In `index.html`, update the head section:

```html
<meta name="description" 
      content="Your professional description here">

<meta name="keywords" 
      content="your, keywords, here">

<meta property="og:title" 
      content="Your Name - Professional Portfolio">

<meta property="og:description" 
      content="Your description here">
```

### Update Sitemap

In `sitemap.xml`, replace domain names:

```xml
<loc>https://your-domain.com/</loc>
```

### Update robots.txt

In `robots.txt`, add your sitemap:

```
Sitemap: https://your-domain.com/sitemap.xml
```

---

## Performance Optimization

### Image Optimization

1. Compress images before uploading
2. Use modern formats (WebP)
3. Enable lazy loading

```html
<img src="image.jpg" alt="Description" loading="lazy">
```

### Minify CSS and JavaScript

1. Use CSS Minifier for `style.css`
2. Use JS Minifier for `js/main.js`
3. Update file references in `index.html`

### Enable Caching

The `.htaccess` file includes caching rules. Ensure it's in your root directory.

### CDN Integration

Replace CDN links in `index.html` with your preferred CDN:

```html
<!-- Google Fonts -->
<link href="https://fonts.googleapis.com/css2?family=...">

<!-- Font Awesome -->
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/...">

<!-- AOS -->
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/...">
```

---

## Contact Form Setup

### EmailJS Integration

1. Sign up at [EmailJS](https://www.emailjs.com/)
2. Get your Service ID and Template ID
3. Update `js/main.js`:

```javascript
emailjs.init('YOUR_PUBLIC_KEY');

async function sendEmail(formData) {
    await emailjs.send(
        'YOUR_SERVICE_ID',
        'YOUR_TEMPLATE_ID',
        formData
    );
}
```

### Form Validation

The form includes built-in validation. To customize:

```javascript
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    // Your validation logic
});
```

---

## Analytics Setup

### Google Analytics

1. Get your Tracking ID from [Google Analytics](https://analytics.google.com)
2. Add to `index.html` before closing `</head>`:

```html
<script async 
        src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

---

## Mobile Optimization

### Test Responsiveness

Use Chrome DevTools to test on different devices:
- Desktop: 1920px
- Tablet: 768px
- Mobile: 375px

### Mobile-Specific Styles

Edit `css/responsive.css` for mobile adjustments.

---

## Deployment Checklist

- [ ] Update all content in `index.html`
- [ ] Replace social media links
- [ ] Add your projects
- [ ] Update skills and experience
- [ ] Set up email form
- [ ] Configure analytics
- [ ] Optimize images
- [ ] Update meta tags
- [ ] Test on mobile devices
- [ ] Check broken links
- [ ] Verify form functionality
- [ ] Submit to search engines

---

## Troubleshooting

### Page Not Loading
- Check browser console (F12) for errors
- Verify all file paths are correct
- Clear cache and refresh

### Animations Not Working
- Ensure AOS library is loaded
- Check `js/main.js` for initialization
- Verify CSS animations are enabled

### Form Not Sending
- Check EmailJS configuration
- Verify internet connection
- Check browser console for errors

### Mobile Display Issues
- Clear browser cache
- Test in different browsers
- Check `css/responsive.css`

---

## Support Resources

- [HTML Documentation](https://developer.mozilla.org/en-US/docs/Web/HTML)
- [CSS Documentation](https://developer.mozilla.org/en-US/docs/Web/CSS)
- [JavaScript Documentation](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
- [Font Awesome Icons](https://fontawesome.com)
- [Google Fonts](https://fonts.google.com)

---

**Last Updated**: December 2024
**Version**: 1.0.0
