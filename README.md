# 🌟 Qura Posts - REST API Social Platform

A modern, full-featured social media platform built with Node.js, Express.js, and EJS templating engine. Create, read, update, and delete posts with a beautiful, responsive user interface.

![Qura Posts Banner](https://img.shields.io/badge/Qura%20Posts-Social%20Platform-blue?style=for-the-badge&logo=node.js)

## 📋 Table of Contents

- [Features](#-features)
- [Technologies Used](#-technologies-used)
- [Installation](#-installation)
- [Usage](#-usage)
- [API Endpoints](#-api-endpoints)
- [Project Structure](#-project-structure)
- [UI Screenshots](#-ui-screenshots)
- [Contributing](#-contributing)
- [License](#-license)

## ✨ Features

### 🚀 Core Functionality
- **Create Posts** - Add new posts with username and content
- **View Posts** - Browse all posts in a beautiful card layout
- **Post Details** - View individual posts with full details
- **Edit Posts** - Update existing post content
- **Delete Posts** - Remove posts with confirmation
- **Unique IDs** - Each post has a UUID for reliable identification

### 🎨 Modern UI/UX
- **Responsive Design** - Works perfectly on desktop, tablet, and mobile
- **Glass Morphism** - Modern transparent card design with blur effects
- **Gradient Backgrounds** - Beautiful purple-blue gradient themes
- **Smooth Animations** - Hover effects and smooth transitions
- **Interactive Buttons** - Color-coded action buttons with icons
- **Professional Typography** - Clean, readable fonts throughout

### 🔧 Technical Features
- **RESTful API** - Proper HTTP methods (GET, POST, PATCH, DELETE)
- **Method Override** - Support for PATCH/DELETE via forms
- **Error Handling** - Comprehensive error handling for invalid requests
- **Template Engine** - Server-side rendering with EJS
- **Static Assets** - CSS and other static file serving
- **In-Memory Storage** - Fast data storage (can be easily upgraded to database)

## 🛠 Technologies Used

| Technology | Purpose | Version |
|------------|---------|---------|
| **Node.js** | Runtime Environment | Latest |
| **Express.js** | Web Framework | ^5.1.0 |
| **EJS** | Template Engine | ^3.1.10 |
| **UUID** | Unique ID Generation | ^13.0.0 |
| **Method-Override** | HTTP Method Support | ^3.0.0 |

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- npm (Node Package Manager)

### Step-by-Step Setup

1. **Clone or Download the Project**
   ```bash
   cd c:\Users\Sujal\Documents\web\REST
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Start the Server**
   ```bash
   node index.js
   ```

4. **Access the Application**
   ```
   http://localhost:1000/posts
   ```

### Quick Start Commands
```bash
# Install all dependencies
npm install express ejs uuid method-override

# Start the development server
node index.js

# The server will start on port 1000
```

## 🎯 Usage

### Starting the Application
1. Open terminal in the project directory
2. Run `node index.js`
3. Open browser and navigate to `http://localhost:1000/posts`

### Creating a New Post
1. Click "Create New Post" button
2. Enter your username
3. Write your post content
4. Click "Publish Post"

### Managing Posts
- **View Details**: Click "View Details" on any post
- **Edit Post**: Click "Edit Post" to modify content
- **Delete Post**: Click "Delete" to remove a post

## 🔗 API Endpoints

### Complete REST API Documentation

| Method | Endpoint | Description | Request Body | Response |
|--------|----------|-------------|--------------|----------|
| `GET` | `/posts` | Get all posts | None | HTML page with all posts |
| `GET` | `/posts/new` | Show create form | None | HTML form for new post |
| `POST` | `/posts` | Create new post | `username`, `content` | Redirect to `/posts` |
| `GET` | `/posts/:id` | Get single post | None | HTML page with post details |
| `GET` | `/posts/:id/edit` | Show edit form | None | HTML form with post data |
| `PATCH` | `/posts/:id` | Update post | `content` | Redirect to `/posts` |
| `DELETE` | `/posts/:id` | Delete post | None | Redirect to `/posts` |

### Example API Usage

#### Creating a Post
```javascript
// POST /posts
// Content-Type: application/x-www-form-urlencoded

username=john_doe&content=Hello%20World!
```

#### Updating a Post
```javascript
// PATCH /posts/:id
// Content-Type: application/x-www-form-urlencoded

content=Updated%20content%20here
```

### Error Handling
- **404 Not Found**: When post ID doesn't exist
- **400 Bad Request**: When required fields are missing
- **500 Internal Error**: For server-side errors

## 📁 Project Structure

```
REST/
├── 📄 index.js              # Main server file
├── 📄 package.json          # Dependencies and project info
├── 📄 README.md            # This documentation
├── 📁 views/               # EJS template files
│   ├── 📄 index.ejs        # Main posts listing page
│   ├── 📄 new.ejs          # Create new post form
│   ├── 📄 show.ejs         # Individual post details
│   └── 📄 edit.ejs         # Edit post form
└── 📁 public/              # Static assets
    └── 📄 style.css        # Modern CSS styling
```

### File Descriptions

#### `index.js` - Server Configuration
- Express.js server setup
- Middleware configuration
- Route definitions
- Error handling
- Port configuration (1000)

#### `views/` - EJS Templates
- **index.ejs**: Homepage displaying all posts with CRUD operations
- **new.ejs**: Form for creating new posts
- **show.ejs**: Detailed view of individual posts
- **edit.ejs**: Form for editing existing posts

#### `public/style.css` - Modern Styling
- Glass morphism design
- Responsive grid layout
- Gradient backgrounds
- Animation effects
- Button styling

## 🎨 UI Screenshots

### 🏠 Home Page (All Posts)
- Beautiful card layout for each post
- Action buttons for View, Edit, Delete
- Create New Post button
- Responsive design

### ➕ Create New Post
- Clean form design
- Input validation
- User-friendly placeholders
- Smooth animations

### 📖 Post Details
- Full post information
- Post ID display
- Action buttons
- Navigation links

### ✏️ Edit Post
- Pre-filled form with existing content
- Author information display
- Update functionality
- Cancel options

## ⚙️ Configuration

### Server Settings
```javascript
const port = 1000;  // Change port here if needed
```

### Data Structure
```javascript
{
  id: "uuid-string",
  username: "string",
  content: "string"
}
```

### Environment Variables (Optional)
```bash
PORT=1000
NODE_ENV=development
```

## 🚀 Deployment

### Local Development
```bash
node index.js
```

### Production Deployment
1. **Heroku**:
   ```bash
   heroku create your-app-name
   git push heroku main
   ```

2. **Vercel**:
   ```bash
   vercel --prod
   ```

3. **Railway**:
   ```bash
   railway deploy
   ```

## 🧪 Testing

### Manual Testing Checklist
- [ ] Create new post
- [ ] View all posts
- [ ] View individual post
- [ ] Edit existing post
- [ ] Delete post
- [ ] Test responsive design
- [ ] Test error handling

### API Testing with Postman
```json
{
  "method": "POST",
  "url": "http://localhost:1000/posts",
  "headers": {
    "Content-Type": "application/x-www-form-urlencoded"
  },
  "body": "username=testuser&content=Test post content"
}
```

## 🔧 Customization

### Changing Colors
Edit `public/style.css`:
```css
/* Change primary gradient */
background: linear-gradient(135deg, #your-color-1, #your-color-2);
```

### Adding New Fields
1. Update data structure in `index.js`
2. Add input fields in forms
3. Update display templates

### Database Integration
Replace in-memory storage with database:
```javascript
// Example with MongoDB
const mongoose = require('mongoose');
// Add your database connection and models
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the ISC License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Sujal Belkhode**
- GitHub: [@yourusername](https://github.com/yourusername)
- Email: your.email@example.com

## 🎉 Acknowledgments

- Express.js team for the amazing framework
- EJS team for the template engine
- UUID library for unique identifiers
- Method-Override for REST API support

## 📞 Support

If you have any questions or need help, please:
1. Check the documentation above
2. Look through existing issues
3. Create a new issue with detailed description

---

## 🚀 Quick Start Summary

```bash
# 1. Navigate to project
cd c:\Users\Sujal\Documents\web\REST

# 2. Install dependencies
npm install

# 3. Start server
node index.js

# 4. Open browser
http://localhost:1000/posts
```

**Enjoy your beautiful Qura Posts social platform! 🎉**

---

*Made with ❤️ by Sujal Belkhode | REST API & Modern UI Design*