# Next.js Product Management App

A full-stack application built with Next.js 15 (App Router) and Express.js featuring product browsing, authentication, and admin product management.

## Features

- ✅ Landing page with 7 engaging sections
- ✅ Mock authentication (email/password)
- ✅ Google OAuth integration
- ✅ Public product listing and details pages
- ✅ Protected admin page to add new products
- ✅ Toast notifications for user feedback
- ✅ Responsive design with Tailwind CSS
- ✅ RESTful API with Express.js
- ✅ MongoDB database integration

## Tech Stack

- Next.js 15/16 (App Router, JavaScript)
- React 18
- NextAuth.js for authentication
- Express.js for backend API
- MongoDB with Mongoose
- Tailwind CSS for styling
- React Hot Toast for notifications

## Prerequisites

- Node.js 18+ installed
- MongoDB installed locally or MongoDB Atlas account
- Google OAuth credentials (optional but recommended)

## Setup & Installation

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd nextjs-product-app
```

### 2. Install Next.js dependencies

```bash
npm install
```

### 3. Install Express server dependencies

```bash
cd server
npm install
cd ..
```

### 4. Configure environment variables

Create `.env.local` in root directory:

```
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key-here
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
NEXT_PUBLIC_API_URL=http://localhost:5000
```

Create `server/.env`:

```
MONGODB_URI=mongodb://localhost:27017/nextjs-products
PORT=5000
NODE_ENV=development
```

### 5. Start MongoDB

```bash
mongod
```

### 6. Seed the database (optional)

```bash
cd server
node seed.js
cd ..
```

### 7. Run the Express API server

```bash
cd server
npm run dev
```

(Server runs on http://localhost:5000)

### 8. Run the Next.js app (in a new terminal)

```bash
npm run dev
```

(App runs on http://localhost:3000)

## Routes Summary

| Route            | Description                                     | Access                     |
| ---------------- | ----------------------------------------------- | -------------------------- |
| `/`              | Landing page with 7 sections                    | Public                     |
| `/login`         | Login page with email/password and Google OAuth | Public                     |
| `/products`      | Product listing page                            | Public                     |
| `/products/[id]` | Individual product details                      | Public                     |
| `/add-item`      | Add new product form                            | Protected (Login required) |

## Login Credentials

**Mock Login:**

- Email: `admin@example.com`
- Password: `admin123`

**Google OAuth:**

- Use any Google account after configuring OAuth credentials

## API Endpoints

- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create new product

## Project Structure

```
nextjs-product-app/
├── app/
│   ├── api/
│   │   └── auth/
│   │       └── [...nextauth]/
│   │           └── route.js
│   ├── products/
│   │   ├── [id]/
│   │   │   └── page.js
│   │   └── page.js
│   ├── add-item/
│   │   └── page.js
│   ├── login/
│   │   └── page.js
│   ├── layout.js
│   ├── page.js
│   └── globals.css
├── components/
│   ├── Navbar.js
│   ├── Footer.js
│   ├── ProductCard.js
│   └── Providers.js
├── lib/
│   └── auth.js
├── server/
│   ├── models/
│   │   └── Product.js
│   ├── index.js
│   ├── seed.js
│   ├── package.json
│   └── .env
├── middleware.js
├── .env.local
├── next.config.mjs
├── package.json
├── postcss.config.mjs
├── tailwind.config.js
└── README.md
```

## Key Features Explained

### Authentication

- Uses NextAuth.js with two providers:
  - **Credentials**: Demo account (admin@example.com / admin123)
  - **Google OAuth**: Connect with your Google account

### Protected Routes

- `/add-item` is protected by middleware that checks authentication
- Unauthenticated users are redirected to `/login`

### Product Management

- Products are stored in MongoDB
- Express API handles all CRUD operations
- Client-side fetching with error handling and loading states

### UI/UX

- Fully responsive design with Tailwind CSS
- Toast notifications for user feedback
- Loading skeletons for better UX
- Mobile-friendly navigation

## Deployment

### Deploy Express API

1. Deploy to Railway, Render, or Heroku
2. Set environment variables (MONGODB_URI)
3. Update NEXT_PUBLIC_API_URL in Next.js

### Deploy Next.js to Vercel

1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

## Environment Variables

### Next.js (.env.local)

- `NEXTAUTH_URL`: Application URL
- `NEXTAUTH_SECRET`: Secret key for NextAuth (generate with `openssl rand -base64 32`)
- `GOOGLE_CLIENT_ID`: Google OAuth client ID
- `GOOGLE_CLIENT_SECRET`: Google OAuth client secret
- `NEXT_PUBLIC_API_URL`: Express API URL (public, accessible from browser)

### Express (server/.env)

- `MONGODB_URI`: MongoDB connection string
- `PORT`: Server port (default: 5000)
- `NODE_ENV`: Environment (development/production)

## Troubleshooting

### MongoDB Connection Error

- Ensure MongoDB is running: `mongod`
- Check MONGODB_URI in `server/.env`
- For remote databases, update with your MongoDB Atlas URI

### API Not Responding

- Check if Express server is running on port 5000
- Verify NEXT_PUBLIC_API_URL in `.env.local`
- Check console for any error messages

### Authentication Issues

- Clear browser cookies
- Ensure NEXTAUTH_SECRET is set
- Check NextAuth configuration in `app/api/auth/[...nextauth]/route.js`

## License

MIT

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
