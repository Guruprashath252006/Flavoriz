# Flavoriz - Premium Recipe Sharing Platform

A modern, full-stack MERN (MongoDB, Express, React, Node.js) recipe sharing platform with Clerk authentication.

## Tech Stack

- **Frontend**: React 18, React Router, Vite
- **Backend**: Node.js, Express
- **Database**: MongoDB with Mongoose
- **Authentication**: [Clerk](https://clerk.com/)
- **HTTP Client**: Axios
- **Typography**: Inter (Body), Playfair Display (Headings)

## Features

- **Authentication**: Secure sign up, login, and user profile management via Clerk
- **Recipe Browsing**: Beautiful grid layout with hover effects and real-time search
- **Dynamic Filtering**: Filter recipes by category (Healthy, Main Course, etc.)
- **Search**: Real-time search by recipe name or ingredients
- **Detailed View**: Comprehensive recipe pages with ingredients, steps, and nutrition info
- **Favorites**: Save and manage your favorite recipes
- **User Profile**: Track your shared recipes and manage your account
- **Recipe Management**: Create, edit, and delete your own recipes
- **Responsive Design**: Fully optimized for mobile, tablet, and desktop

## Setup Instructions

### Prerequisites

- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- Clerk account for authentication

### 1. Clone and Install

```bash
git clone <your-repo-url>
cd Recipe

# Install frontend dependencies
npm install

# Install backend dependencies
cd server
npm install
cd ..
```

### 2. MongoDB Setup

**Option A: MongoDB Atlas (Recommended)**
1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Get your connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/flavoriz`)

**Option B: Local MongoDB**
1. Install MongoDB locally
2. Start MongoDB service
3. Use connection string: `mongodb://localhost:27017/flavoriz`

### 3. Clerk Setup

1. Go to [Clerk Dashboard](https://dashboard.clerk.com/)
2. Create a new application
3. Copy your **Publishable Key** and **Secret Key**

### 4. Environment Variables

Create `.env` file in the root directory:
```env
VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key_here
VITE_API_URL=http://localhost:5000
```

Create `server/.env` file:
```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string_here
CLERK_SECRET_KEY=your_clerk_secret_key_here
```

### 5. Seed Database (Optional)

```bash
cd server
npm run seed
cd ..
```

### 6. Run the Application

Open two terminal windows:

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Project Structure

```text
/server
  /models          - MongoDB schemas (Recipe, Favorite)
  /routes          - API routes (recipes, favorites)
  /middleware      - Auth middleware
  server.js        - Express server entry point
  seed.js          - Database seeding script

/src
  /components      - React components
  /services        - API service layer
  main.jsx         - React app entry point
  App.jsx          - Main app with routing

/css
  style.css        - Custom design system
```

## API Endpoints

### Recipes
- `GET /api/recipes` - Get all recipes (public)
- `GET /api/recipes/:id` - Get single recipe (public)
- `GET /api/recipes/user/:userId` - Get user's recipes (public)
- `POST /api/recipes` - Create recipe (protected)
- `PUT /api/recipes/:id` - Update recipe (protected, author only)
- `DELETE /api/recipes/:id` - Delete recipe (protected, author only)
- `POST /api/recipes/:id/rate` - Rate recipe (protected)

### Favorites
- `GET /api/favorites` - Get user's favorites (protected)
- `GET /api/favorites/ids` - Get favorite IDs (protected)
- `POST /api/favorites/:recipeId` - Add to favorites (protected)
- `DELETE /api/favorites/:recipeId` - Remove from favorites (protected)

## Deployment

### Backend (Railway/Render/Heroku)
1. Push code to GitHub
2. Connect repository to hosting service
3. Set environment variables
4. Deploy

### Frontend (Vercel/Netlify)
1. Connect GitHub repository
2. Set build command: `npm run build`
3. Set output directory: `dist`
4. Add environment variables
5. Deploy

## Future Enhancements
- [ ] Image upload via Cloudinary or UploadThing
- [ ] Social features: Likes, Comments, and Following
- [ ] Dark mode toggle
- [ ] Recipe recommendations based on preferences
- [ ] Meal planning and shopping lists
