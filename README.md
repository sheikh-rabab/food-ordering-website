# Food Delivery Website

A full-stack food delivery application built from scratch to demonstrate system design, RESTful API development, database management, and security best practices. Features location-based restaurant filtering, real-time cart management, and secure user authentication.

##  Project Highlights

**Backend Architecture & System Design**
- RESTful API architecture with Express.js following REST principles
- MySQL database with normalized schema design (users, restaurants, menu_items, order_history)
- Custom location-based filtering system grouping nearby delivery areas
- Secure password hashing with bcrypt (salt rounds: 10)
- Session-based authentication with server-side validation
- Prepared SQL statements preventing injection attacks
- CORS middleware for secure cross-origin requests

**Database Management**
- Relational database design with proper foreign key relationships
- Parameterized queries preventing SQL injection
- Efficient querying with indexed lookups by restaurant_id and user_id
- JSON serialization for complex cart data storage
- Transaction handling for order processing

**Security Implementation**
- Password validation requiring uppercase, lowercase, numbers, and 8+ characters
- Bcrypt hashing for credential storage
- Environment variables for sensitive configuration (`.env`)
- Input sanitization on both client and server
- Authentication guards on protected routes
- Escape handling for special characters in dynamic content

##  Features

- **User Authentication**: Secure signup/login with password validation and hashing
- **Location-Based Filtering**: Restaurants displayed based on user's delivery area with nearby location grouping
- **Dynamic Menu System**: Category-organized menus fetched via RESTful endpoints
- **Real-Time Cart Management**: Add/remove items with quantity controls and live price calculation
- **Order Processing**: Complete checkout flow with subtotal, delivery fees, and VAT calculation
- **Responsive Design**: Mobile-friendly interface with CSS animations
- **Session Persistence**: SessionStorage maintains cart and user state across pages

##  Tech Stack

**Backend**
- Node.js with Express.js
- MySQL2 for database connectivity
- bcrypt for password encryption
- CORS middleware
- dotenv for environment management

**Frontend**
- Vanilla JavaScript (ES6+)
- HTML5 & CSS3 with responsive design
- SessionStorage for client-side state
- Fetch API for async server communication

##  Project Structure

```
food-delivery-website/
├── server.js                 # Express server & API routes
├── locationService.js        # Location grouping logic
├── public/
│   ├── html/                # Static pages
│   ├── css/                 # Responsive stylesheets
│   └── js/
│       ├── signup.js        # Client-side validation
│       ├── login.js         # Authentication handler
│       ├── mainpage.js      # Restaurant listing
│       ├── menu.js          # Dynamic menu & cart
│       ├── checkout.js      # Order summary
│       └── confirm.js       # Order confirmation
└── .env                     # Database credentials
```

##  API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/signup` | User registration with validation |
| POST | `/login` | Authentication with bcrypt comparison |
| GET | `/restaurants/:userLocation` | Fetch nearby restaurants |
| GET | `/api/menu/:restaurantId` | Get restaurant menu items |
| POST | `/api/orders` | Process order with cart data |

##  Key Implementation Details

**Password Security**
```javascript
// Server-side hashing
const hashedPassword = await bcrypt.hash(pass, 10);

// Login verification
const passwordMatch = await bcrypt.compare(pass, user.Password);
```

**SQL Injection Prevention**
```javascript
// Parameterized queries
const sql = "SELECT * FROM users WHERE Email=?";
sqldb.query(sql, [email], callback);
```

**Location-Based Filtering**
```javascript
// Dynamic area grouping
const nearbyAreas = getNearbyAreas(userLocation);
const placeholders = nearbyAreas.map(() => '?').join(',');
const sql = `SELECT * FROM restaurants WHERE Location IN (${placeholders})`;
```

##  Learning Outcomes

- **System Design**: Architected a scalable multi-tier application with separation of concerns
- **RESTful APIs**: Designed and implemented resource-based endpoints following REST conventions
- **Database Management**: Created normalized schemas and optimized queries for performance
- **Security**: Implemented industry-standard authentication and input validation
- **Async JavaScript**: Managed complex asynchronous flows with async/await and Promises
- **Problem Solving**: Debugged CORS issues, state management, and SQL query optimization

## Issues Dealt With

1. **State Persistence**: Implemented SessionStorage strategy for cart management across page navigation
2. **SQL Injection**: Migrated from string concatenation to parameterized queries
3. **Password Security**: Integrated bcrypt with proper async handling in Express routes
4. **Location Filtering**: Designed custom grouping system for delivery area optimization
5. **Cart Synchronization**: Maintained UI consistency between menu.js and checkout.js

## Update Plans For The Future

- Email verification via Nodemailer middleware
- Image upload integration for restaurant covers and menu items
- User dashboard with order history
- Coupon/voucher implementation
- Payment gateway integration (Stripe/SSLCommerz)

## ⚙️ Setup & Installation

1. Clone the repository:
```
git clone https://github.com/sheikh-rabab/food-delivery-website.git
cd food-delivery-website
```

2. Install dependencies:
```
npm install express mysql2 bcrypt cors dotenv
```

3. Configure environment variables (`.env`):
```
DB_HOST=localhost
DB_USER=your_username
DB_PASSWORD=your_password
DB_NAME=food_delivery
PORT=8800
```

4. Create MySQL database:
```
CREATE DATABASE food_delivery;
-- Import schema (tables: users, restaurants, menu_items, order_history)
```

5. Start the server:
```
node server.js
```

6. Access at `http://localhost:8800`

##  Database Schema

**users**: id, Name, Email, Password (hashed), Address, Location  
**restaurants**: id, Name, Location, Cuisine_Type, Rating  
**menu_items**: id, restaurant_id, item_name, description, price, category, available  
**order_history**: id, user_id, restaurant_id, cart (JSON), total_amount, order_datetime

##  License

This project is open source, it is primarily created for the purpose of executing the techstack I have learned over the last 2 years and integrate it in a big fullstack project like this.

---

**Developer**: Sheikh Rabab  
**Focus**: Backend Development, System Design, Database Management  
**Contact**: [GitHub](https://github.com/sheikh-rabab)
