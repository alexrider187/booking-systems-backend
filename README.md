📅 Booking System API (Node.js + Express + MongoDB)

A full-featured booking management backend built with Node.js, Express, and MongoDB.
It includes authentication, resource management, and booking workflows with statuses like pending, approved, cancelled, and rejected.

This project demonstrates a production-ready API design with clean code structure and modular separation of concerns (models, controllers, routes).

🚀 Features

🔐 User Authentication (JWT-based)

👥 Role-based Access (Admin vs. User)

🛠 Resource Management

Create & manage resources (e.g., rooms, cars, equipment, etc.)

📅 Booking System

Create bookings for resources

Admin can approve or reject

Users can cancel their bookings

Status tracking: pending, approved, cancelled, rejected

📂 Organized project structure:

models/ → MongoDB schemas

controllers/ → Business logic

routes/ → API endpoints

app.js → Express app config

server.js → Server bootstrap

🌍 Environment configuration with .env

🗂 Project Structure
backend-booking-system/
├── models/
│   ├── User.js
│   ├── Resource.js
│   └── Booking.js
├── controllers/
│   ├── authController.js
│   ├── bookingController.js
│   └── resourceController.js
├── routes/
│   ├── authRoutes.js
│   ├── bookingRoutes.js
│   └── resourceRoutes.js
├── middleware/
│   ├── authMiddleware.js
│   └── errorHandler.js
├── app.js
├── server.js
├── .env
├── package.json
└── README.md

⚙️ Tech Stack

Node.js – Backend runtime

Express.js – API framework

MongoDB + Mongoose – Database and ODM

JWT – Authentication & authorization

dotenv – Environment configuration

bcrypt – Password hashing

Nodemon (dev only) – Auto reload server

🔑 API Endpoints
Auth

POST /api/auth/register → Register new user

POST /api/auth/login → Login user & get token

Bookings

POST /api/bookings → Create a booking (User)

GET /api/bookings/my → Get logged-in user's bookings

GET /api/bookings → Get all bookings (Admin only)

GET /api/bookings/:id → Get booking by ID

PUT /api/bookings/:id/approve → Approve booking (Admin only)

PUT /api/bookings/:id/reject → Reject booking (Admin only)

PUT /api/bookings/:id/cancel → Cancel booking (User/Admin)

Resources

POST /api/resources → Add new resource (Admin)

GET /api/resources → Get all resources

GET /api/resources/:id → Get resource by ID

🛠 Installation & Setup

Clone repo

git clone https://github.com/alexrider187/booking-systems-backend.git
cd booking-system-backend


Install dependencies

npm install


Setup environment variables
Create a .env file in the root:

PORT=5000
MONGO_URI=mongodb+srv://<your_mongo_connection>
JWT_SECRET=your_jwt_secret


Run in development

npm run dev


Run in production

npm start

📸 Example Booking Workflow

User creates a booking → status: pending

Admin reviews bookings:

Approve → status: approved

Reject → status: rejected

User cancels if needed → status: cancelled

✅ What This Project Shows Employers

Real-world REST API design

Authentication & Authorization best practices

Clean separation of concerns (models, controllers, routes)

Secure coding: JWT, bcrypt, middleware

MongoDB data modeling with relationships

Scalable architecture that can be extended (payments, notifications, etc.)

📌 Future Improvements

Email notifications on booking status change

Admin dashboard (with analytics)

Payment integration (Stripe/PayPal)

Docker containerization

👨‍💻 Author

Built by [Dickson Ngari] 🚀
If you're hiring, I’d love to chat! Connect with me on LinkedIn

🔥 This README is recruiter-friendly:

Explains project clearly.

Shows technical depth.

Demonstrates professionalism.