HNG Stage 1 - Multi-Page Profile Application
A responsive, accessible multi-page web application featuring a profile card, about page, and contact form with validation.

🚀 Features
Responsive Design: Works seamlessly across mobile, tablet, and desktop devices
Dark Mode: Toggle between light and dark themes with persistent preference
Accessibility: Full keyboard navigation, ARIA labels, semantic HTML
Form Validation: Real-time validation with clear error messages
Fixed Navigation: Consistent navigation bar across all pages
📄 Pages
1. Home (index.html)
Profile card with avatar, bio, and social links
Real-time clock showing current time in milliseconds
Hobbies and dislikes sections
Fully centered layout
2. About (about.html)
Personal bio
Program goals
Areas of low confidence
Note to future self
Extra thoughts
3. Contact (contact.html)
Contact form with validation
Required fields: Full Name, Email, Subject, Message
Email format validation
Minimum message length (10 characters)
Success message on valid submission
🛠️ Technologies Used
HTML5 (Semantic markup)
CSS3 (Flexbox, Grid, Custom Properties)
Vanilla JavaScript (ES6+)
No external dependencies
📋 Installation & Usage
Clone the repository
bash
   git clone <your-repo-url>
   cd <your-project-folder>
File Structure
   project/
   ├── index.html
   ├── about.html
   ├── contact.html
   ├── style.css
   ├── script.js
   ├── contact.js
   ├── README.md
   └── image/
       └── my pic.jpg
Add Your Profile Picture
Place your profile picture in the image/ folder
Name it my pic.jpg or update the path in index.html
Open in Browser
Simply open index.html in your web browser
Or use a local server like Live Server (VS Code extension)
✨ Accessibility Features
Semantic HTML elements (<header>, <nav>, <main>, <article>, <section>)
ARIA labels and roles for screen readers
Keyboard navigation support
Focus indicators for interactive elements
Proper form labels linked with inputs
Error messages with aria-live regions
Alt text for images
🎨 Theme Toggle
Click the theme toggle button (🌙/☀️) in the navigation bar
Theme preference is saved to localStorage
Persists across page refreshes and sessions
✅ Form Validation Rules
Contact Form
Full Name: Required, cannot be empty
Email: Required, must be valid format (name@example.com)
Subject: Required, cannot be empty
Message: Required, minimum 10 characters
Error Handling
Real-time validation on form submission
Clear error messages below each field
First invalid field receives focus
Success message displayed after valid submission
📱 Responsive Breakpoints
Mobile: < 600px
Tablet: 600px - 768px
Desktop: > 768px
🧪 Testing
All required data-testid attributes are implemented:

Navigation
nav-home
nav-about
nav-contact
Profile Card (Home)
test-profile-card
test-user-avatar
test-user-info
test-user-name
test-user-bio
test-user-time
test-user-social
test-user-social-links
test-user-social-twitter
test-user-social-github
test-user-hobbies
test-user-dislikes
About Page
test-about-page
test-about-bio
test-about-goals
test-about-confidence
test-about-future-note
test-about-extra
Contact Form
test-contact-name
test-contact-email
test-contact-subject
test-contact-message
test-contact-submit
test-contact-error-name
test-contact-error-email
test-contact-error-subject
test-contact-error-message
test-contact-success
🔧 Customization
Update Personal Information
Edit the following in index.html:

Profile name
Bio
Social media links
Hobbies
Dislikes
Update About Content
Edit sections in about.html:

Bio
Goals
Confidence areas
Future note
Extra thoughts
Styling
Customize colors and fonts in style.css:

css
/* Primary color */
--primary-color: #0066ff;

/* Background colors */
--light-bg: #f4f6f8;
--dark-bg: #121212;
🌐 Deployment
GitHub Pages
Push code to GitHub repository
Go to Settings > Pages
Select main branch as source
Save and visit the provided URL
Netlify
Sign up at netlify.com
Drag and drop project folder
Get instant deployment URL
Vercel
Install Vercel CLI: npm i -g vercel
Run vercel in project directory
Follow prompts for deployment
📝 License
This project is open source and available for educational purposes.

👤 Author
Mitchel Okoh

Twitter: @Okoh_mitchel
GitHub: [Your GitHub Profile]
🙏 Acknowledgments
HNG Internship Program
MDN Web Docs for accessibility guidelines
W3C for web standards
Built with ❤️ for HNG Stage 1

