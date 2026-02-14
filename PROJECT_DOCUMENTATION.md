# 🚗 Car Rental Platform - Complete Project Documentation

## 📋 Table of Contents
1. [Project Overview](#project-overview)
2. [Technical Architecture](#technical-architecture)
3. [Technology Stack](#technology-stack)
4. [System Architecture](#system-architecture)
5. [Database Schema](#database-schema)
6. [Business Logic & Features](#business-logic--features)
7. [API Endpoints](#api-endpoints)
8. [Project Structure](#project-structure)
9. [Setup & Installation](#setup--installation)
10. [Running the Project](#running-the-project)
11. [Configuration](#configuration)
12. [Security Implementation](#security-implementation)
13. [Troubleshooting](#troubleshooting)

---

## 📖 Project Overview

This is a **full-stack car rental management system** that enables customers to rent cars from agencies, with administrative oversight. The platform supports three distinct user roles (Customer, Agency, Admin) with role-based access control, secure authentication, and comprehensive car rental management features.

### Key Objectives
- **Streamline car rental operations** for customers and agencies
- **Enable agencies** to manage car listings, bookings, and availability
- **Provide administrators** with platform management tools and analytics
- **Ensure security** through JWT authentication and role-based authorization
- **Deliver responsive UI** for optimal user experience across devices

---

## 🏗️ Technical Architecture

### Architecture Pattern
- **Backend**: RESTful API using Spring Boot (MVC pattern)
- **Frontend**: Single Page Application (SPA) using React.js
- **Database**: Relational database (MySQL) with JPA/Hibernate ORM
- **Authentication**: JWT (JSON Web Token) based stateless authentication
- **Security**: Spring Security with custom JWT filter

### Communication Flow
```
React Frontend (Port 5173) 
    ↕ HTTP/REST API
Spring Boot Backend (Port 8000)
    ↕ JPA/Hibernate
MySQL Database (Port 3306)
```

---

## 🛠️ Technology Stack

### Backend
| Technology | Version | Purpose |
|------------|---------|---------|
| **Java** | 17 | Programming language |
| **Spring Boot** | 3.4.1 | Framework |
| **Spring Security** | 3.4.1 | Authentication & Authorization |
| **Spring Data JPA** | 3.4.1 | Database abstraction |
| **Hibernate** | (via JPA) | ORM |
| **MySQL Connector** | Latest | Database driver |
| **JWT (jjwt)** | 0.12.5 | Token generation/validation |
| **Lombok** | Latest | Code generation |
| **Maven** | Latest | Build tool |
| **Spring Mail** | 3.4.1 | Email notifications |

### Frontend
| Technology | Version | Purpose |
|------------|---------|---------|
| **React** | 18.3.1 | UI library |
| **React Router DOM** | 7.1.1 | Routing |
| **Axios** | 1.7.9 | HTTP client |
| **Vite** | 6.0.6 | Build tool & dev server |
| **Tailwind CSS** | 4.0.14 | Styling |
| **Bootstrap** | 5.3.3 | UI components |
| **Material-UI** | 6.4.8 | UI components |
| **Ant Design** | 5.23.1 | UI components |
| **React Calendar** | 5.1.0 | Date picker |
| **React Toastify** | 11.0.3 | Notifications |
| **Recharts** | 2.15.1 | Charts/Graphs |

### Database
- **MySQL** 8.0+ (or compatible)

---

## 🏛️ System Architecture

### Component Diagram
```
┌─────────────────────────────────────────────────────────────┐
│                    React Frontend (SPA)                      │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐  │
│  │  Pages   │  │Components │  │ Context  │  │   API    │  │
│  │          │  │          │  │ (Auth)   │  │ (Axios)  │  │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘  │
└───────────────────────────┬─────────────────────────────────┘
                             │ HTTP/REST
                             │ JWT Token
                             ▼
┌─────────────────────────────────────────────────────────────┐
│              Spring Boot Backend (REST API)                  │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐  │
│  │Controller│  │ Service  │  │Repository│  │   JWT    │  │
│  │  Layer   │  │  Layer   │  │  Layer   │  │  Filter  │  │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘  │
│  ┌──────────────────────────────────────────────────────┐  │
│  │         Spring Security (Authentication)              │  │
│  └──────────────────────────────────────────────────────┘  │
└───────────────────────────┬─────────────────────────────────┘
                             │ JPA/Hibernate
                             ▼
┌─────────────────────────────────────────────────────────────┐
│                    MySQL Database                            │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐  │
│  │  Users   │  │   Cars   │  │  Orders  │  │  Rents   │  │
│  │  Tables  │  │  Tables  │  │  Tables  │  │  Tables  │  │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘  │
└─────────────────────────────────────────────────────────────┘
```

---

## 🗄️ Database Schema

### Core Entities

#### 1. **OurUsers** (Base User Entity)
```sql
- id (INT, PK, Auto)
- email (VARCHAR, UNIQUE, NOT NULL)
- password (VARCHAR, NOT NULL) -- BCrypt hashed
- role (VARCHAR) -- 'Admin', 'Agency', 'Customer'
- accountStatus (VARCHAR) -- 'Active', 'Suspended', 'Pending'
```

#### 2. **Agency** (Extends OurUsers)
```sql
- id (INT, PK, FK → OurUsers.id)
- ourUsers (OneToOne → OurUsers)
- username (VARCHAR)
- phoneNumber (VARCHAR)
- address (VARCHAR)
- city (VARCHAR)
- verificationStatus (ENUM) -- 'PENDING', 'VERIFIED', 'REJECTED'
- nrcImageData (BLOB) -- NRC document image
- nrcImageName (VARCHAR)
- nrcImageType (VARCHAR)
```

#### 3. **Customer** (Extends OurUsers)
```sql
- id (INT, PK, FK → OurUsers.id)
- ourUsers (OneToOne → OurUsers)
- username (VARCHAR)
- phoneNumber (VARCHAR)
- address (VARCHAR)
- city (VARCHAR)
- verificationStatus (ENUM) -- 'PENDING', 'VERIFIED', 'REJECTED'
- nrcImageData (BLOB) -- NRC document image
- nrcImageName (VARCHAR)
- nrcImageType (VARCHAR)
```

#### 4. **Car**
```sql
- id (BIGINT, PK, Auto)
- agency_id (INT, FK → Agency.id, NOT NULL)
- brand (VARCHAR, NOT NULL)
- model (VARCHAR, NOT NULL)
- year (INT, NOT NULL)
- licensePlate (VARCHAR, UNIQUE, NOT NULL)
- vin (VARCHAR, UNIQUE, NOT NULL) -- Vehicle Identification Number
- mileage (INT, NOT NULL)
- color (VARCHAR, NOT NULL)
- category (ENUM) -- SUV, HATCHBACK, SEDAN, COUPE, CONVERTIBLE, TRUCK, VAN, OTHER
- fuelType (ENUM) -- PETROL, DIESEL, ELECTRIC, HYBRID, OTHER
- transmission (ENUM) -- AUTOMATIC, MANUAL
- seats (INT, NOT NULL)
- features (VARCHAR)
- description (TEXT)
- pricePerDay (DECIMAL, NOT NULL)
- driverFeePerDay (DECIMAL, NOT NULL)
- available (BOOLEAN, DEFAULT true)
- avgRating (DOUBLE, DEFAULT 0.0)
- ratingCount (INT, DEFAULT 0)
- totalRents (INT, DEFAULT 0)
- totalMoneyMade (DECIMAL, DEFAULT 0.00)
- totalDaysRented (INT, DEFAULT 0)
- imageData (BLOB) -- Main image
- imageName (VARCHAR)
- imageType (VARCHAR)
- firstImageData (BLOB) -- Optional image 1
- firstImageName (VARCHAR)
- firstImageType (VARCHAR)
- secondImageData (BLOB) -- Optional image 2
- secondImageName (VARCHAR)
- secondImageType (VARCHAR)
- thirdImageData (BLOB) -- Optional image 3
- thirdImageName (VARCHAR)
- thirdImageType (VARCHAR)
```

#### 5. **RentalOrder** (Booking Request)
```sql
- id (BIGINT, PK, Auto)
- car_id (BIGINT, FK → Car.id, NOT NULL)
- customer_id (INT, FK → Customer.id, NOT NULL)
- startDate (DATE, NOT NULL)
- endDate (DATE, NOT NULL)
- pickUpLocation (VARCHAR, NOT NULL)
- dropOffLocation (VARCHAR, NOT NULL)
- includeDriver (BOOLEAN, NOT NULL)
- driverFeePerDay (DECIMAL, NOT NULL)
- customerPhoneNumber (VARCHAR, NOT NULL)
- pricePerDay (DECIMAL, NOT NULL) -- Snapshot of car price
- totalPrice (DECIMAL, NOT NULL)
- status (ENUM) -- CANCEL, PENDING, APPROVED, DENIED
- orderDate (DATETIME, NOT NULL)
```

#### 6. **Rent** (Active Rental)
```sql
- id (BIGINT, PK, Auto)
- order_id (BIGINT, FK → RentalOrder.id, UNIQUE, NOT NULL)
- car_id (BIGINT, FK → Car.id, NOT NULL)
- customer_id (INT, FK → Customer.id, NOT NULL)
- rentStatus (ENUM) -- NOT_STARTED, ONGOING, COMPLETED
- startDate (DATE, NOT NULL)
- endDate (DATE, NOT NULL)
- includeDriver (BOOLEAN, NOT NULL)
- driverFee (DECIMAL, NOT NULL)
- totalPrice (DECIMAL, NOT NULL)
- customerPhoneNumber (VARCHAR, NOT NULL)
- createdDate (DATETIME, NOT NULL)
```

#### 7. **Ratings**
```sql
- id (BIGINT, PK, Auto)
- car_id (BIGINT, FK → Car.id, NOT NULL)
- customer_id (INT, FK → Customer.id, NOT NULL)
- ratingValue (INT, NOT NULL) -- 1-5
- UNIQUE(car_id, customer_id) -- One rating per customer per car
```

#### 8. **Feedback**
```sql
- id (BIGINT, PK, Auto)
- customer_id (INT, FK → Customer.id)
- subject (VARCHAR)
- message (TEXT)
- adminResponse (TEXT)
- createdAt (DATETIME)
```

### Entity Relationships
```
OurUsers (1) ──< (1) Agency
OurUsers (1) ──< (1) Customer
Agency (1) ──< (*) Car
Car (*) ──< (*) RentalOrder ──< (1) Rent
Car (*) ──< (*) Ratings
Customer (*) ──< (*) RentalOrder
Customer (*) ──< (*) Rent
Customer (*) ──< (*) Ratings
Customer (*) ──< (*) Feedback
```

---

## 💼 Business Logic & Features

### 1. **User Management**

#### Registration Flow
1. User registers with email, password, and role (Customer/Agency/Admin)
2. System creates `OurUsers` record
3. Based on role, creates corresponding `Agency` or `Customer` entity
4. Password is hashed using BCrypt
5. Account status set to 'Pending' (for Agency/Customer) or 'Active' (for Admin)
6. User receives confirmation (if email service configured)

#### Authentication Flow
1. User submits email and password
2. Backend validates credentials
3. If valid, generates JWT token containing:
   - User email
   - User role
   - Expiration time (typically 24 hours)
4. Token returned to frontend
5. Frontend stores token in localStorage
6. All subsequent requests include token in `Authorization: Bearer <token>` header
7. Backend validates token on each request via `JWTAuthFilter`

#### Role-Based Access Control
- **Customer**: Can view cars, create orders, rate cars, view own orders/rents
- **Agency**: Can manage cars (CRUD), view/approve orders, view own rents
- **Admin**: Can manage users, view statistics, verify agencies/customers

### 2. **Car Management**

#### Car Creation (Agency)
1. Agency selects car details (brand, model, year, etc.)
2. Uploads main image (required) and up to 3 additional images
3. System validates:
   - License plate uniqueness
   - VIN uniqueness
   - Required fields
4. Car saved with `available = true`
5. Images stored as BLOB in database

#### Car Availability Check
- Before creating order, system checks:
  - Car `available` flag is `true`
  - No overlapping approved orders/rents for the requested dates
- If conflict exists, order creation is blocked

#### Car Filtering & Search
- Filter by: brand, model, category, fuel type, seats, price range, year range
- Search by: brand, model, or description keywords
- Results paginated for performance

### 3. **Rental Order System**

#### Order Creation (Customer)
1. Customer selects car and dates
2. Chooses pickup/dropoff locations
3. Optionally includes driver
4. System calculates:
   - `totalPrice = (endDate - startDate) * pricePerDay`
   - If driver included: `totalPrice += (endDate - startDate) * driverFeePerDay`
5. Order created with status `PENDING`
6. Snapshot of car price stored in order (prevents price changes affecting existing orders)

#### Order Approval/Denial (Agency)
1. Agency views pending orders for their cars
2. Can approve or deny
3. On approval:
   - Order status → `APPROVED`
   - Car availability checked again
   - If available, `Rent` record created with status `NOT_STARTED`
   - Car `available` flag may be set to `false` (depending on business logic)
4. On denial:
   - Order status → `DENIED`
   - Customer notified

#### Order Cancellation
- Customer can cancel `PENDING` orders
- Status → `CANCEL`
- Car availability restored

### 4. **Rental Lifecycle**

#### Rent Status Flow
```
NOT_STARTED → ONGOING → COMPLETED
```

1. **NOT_STARTED**: Rent created from approved order, start date not reached
2. **ONGOING**: Start date reached, rental active
3. **COMPLETED**: End date passed, rental finished

#### Automatic Updates
- System can update rent status based on current date (via scheduled tasks or manual triggers)
- On completion, car `available` flag set back to `true`
- Car statistics updated:
  - `totalRents++`
  - `totalMoneyMade += totalPrice`
  - `totalDaysRented += (endDate - startDate)`

### 5. **Rating System**

#### Rating Submission (Customer)
1. Customer can rate cars they have rented (completed)
2. Rating value: 1-5 stars
3. If customer already rated, rating is updated (not duplicated)
4. System recalculates car's `avgRating`:
   ```
   avgRating = SUM(all ratings) / COUNT(ratings)
   ```
5. `ratingCount` incremented (only on first rating)

#### Rating Display
- Average rating displayed on car detail pages
- Individual ratings can be viewed (if implemented)

### 6. **Verification System**

#### Agency/Customer Verification
1. User uploads NRC (National Registration Card) image
2. Verification request created with status `PENDING`
3. Admin reviews document
4. Admin approves → status `VERIFIED`
5. Admin rejects → status `REJECTED` (user can resubmit)

### 7. **Statistics & Analytics**

#### Admin Dashboard
- Total users (by role)
- Total cars
- Total orders/rents
- Revenue statistics
- Agency performance metrics
- Customer activity metrics

#### Agency Dashboard
- Total cars owned
- Total orders/rents
- Revenue from rentals
- Most rented cars
- Availability statistics

### 8. **Notification System**
- Email notifications for:
  - Order approval/denial
  - Order cancellation
  - Account verification status
  - Password reset (if implemented)

---

## 🔌 API Endpoints

### Authentication (`/auth`)
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/auth/register` | Register new user | No |
| POST | `/auth/login` | Login user | No |
| POST | `/auth/refresh` | Refresh JWT token | Yes |

### Public Car Viewing (`/view/cars`)
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/view/cars` | Get all cars | No |
| GET | `/view/cars/{id}` | Get car by ID | No |
| GET | `/view/cars/filter` | Filter cars | No |
| GET | `/view/cars/available` | Get available cars | No |

### Agency Car Management (`/agency/cars`)
| Method | Endpoint | Description | Auth Required | Role |
|--------|----------|-------------|---------------|------|
| GET | `/agency/cars` | Get agency's cars | Yes | Agency/Admin |
| GET | `/agency/cars/{id}` | Get car by ID | Yes | Agency/Admin |
| POST | `/agency/cars` | Create car | Yes | Agency/Admin |
| PUT | `/agency/cars/{id}` | Update car | Yes | Agency/Admin |
| DELETE | `/agency/cars/{id}` | Delete car | Yes | Agency/Admin |
| PUT | `/agency/cars/{id}/availability` | Update availability | Yes | Agency/Admin |

### Rental Orders (`/rent/orders`)
| Method | Endpoint | Description | Auth Required | Role |
|--------|----------|-------------|---------------|------|
| POST | `/rent/orders` | Create order | Yes | Customer |
| GET | `/rent/orders` | Get orders | Yes | Customer/Agency |
| GET | `/rent/orders/{id}` | Get order by ID | Yes | Customer/Agency |
| PUT | `/rent/orders/{id}/approve` | Approve order | Yes | Agency |
| PUT | `/rent/orders/{id}/deny` | Deny order | Yes | Agency |
| PUT | `/rent/orders/{id}/cancel` | Cancel order | Yes | Customer |

### Rents (`/api/rents`)
| Method | Endpoint | Description | Auth Required | Role |
|--------|----------|-------------|---------------|------|
| GET | `/api/rents` | Get rents | Yes | Customer/Agency |
| GET | `/api/rents/{id}` | Get rent by ID | Yes | Customer/Agency |
| PUT | `/api/rents/{id}/status` | Update rent status | Yes | Agency |

### Ratings (`/ratings/cars`)
| Method | Endpoint | Description | Auth Required | Role |
|--------|----------|-------------|---------------|------|
| POST | `/ratings/cars/{carId}` | Rate car | Yes | Customer |
| GET | `/ratings/cars/{carId}` | Get car ratings | No |

### Agency Management (`/agency`)
| Method | Endpoint | Description | Auth Required | Role |
|--------|----------|-------------|---------------|------|
| GET | `/agency/profile` | Get agency profile | Yes | Agency |
| PUT | `/agency/profile` | Update profile | Yes | Agency |

### Customer Management (`/customer`)
| Method | Endpoint | Description | Auth Required | Role |
|--------|----------|-------------|---------------|------|
| GET | `/customer/profile` | Get customer profile | Yes | Customer |
| PUT | `/customer/profile` | Update profile | Yes | Customer |

### Admin Management (`/admin`)
| Method | Endpoint | Description | Auth Required | Role |
|--------|----------|-------------|---------------|------|
| GET | `/admin/users` | Get all users | Yes | Admin |
| PUT | `/admin/users/{id}/status` | Update user status | Yes | Admin |
| GET | `/admin/stats` | Get statistics | Yes | Admin |
| GET | `/admin/agencies` | Get agencies | Yes | Admin |
| GET | `/admin/customers` | Get customers | Yes | Admin |

### Verification (`/agency/verification`, `/customer/verification`, `/admin/verifications`)
| Method | Endpoint | Description | Auth Required | Role |
|--------|----------|-------------|---------------|------|
| POST | `/agency/verification` | Submit verification | Yes | Agency |
| POST | `/customer/verification` | Submit verification | Yes | Customer |
| GET | `/admin/verifications` | Get pending verifications | Yes | Admin |
| PUT | `/admin/verifications/{id}/approve` | Approve verification | Yes | Admin |
| PUT | `/admin/verifications/{id}/reject` | Reject verification | Yes | Admin |

### Feedback (`/feedback`)
| Method | Endpoint | Description | Auth Required | Role |
|--------|----------|-------------|---------------|------|
| POST | `/feedback` | Submit feedback | Yes | Customer |
| GET | `/feedback` | Get feedbacks | Yes | Admin |
| PUT | `/feedback/{id}/response` | Respond to feedback | Yes | Admin |

### Statistics (`/public/api/stats`)
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/public/api/stats` | Get public statistics | No |

---

## 📁 Project Structure

### Backend Structure
```
Spring Boot/
├── src/
│   ├── main/
│   │   ├── java/com/mzp/carrental/
│   │   │   ├── CarRentalApplication.java          # Main application class
│   │   │   ├── config/                           # Configuration classes
│   │   │   │   ├── CorsConfig.java              # CORS configuration
│   │   │   │   ├── JWTAuthFilter.java            # JWT authentication filter
│   │   │   │   └── SecurityConfig.java           # Spring Security configuration
│   │   │   ├── controller/                       # REST Controllers
│   │   │   │   ├── admin/                        # Admin controllers
│   │   │   │   ├── agency/                       # Agency controllers
│   │   │   │   ├── car/                          # Car controllers
│   │   │   │   ├── customer/                     # Customer controllers
│   │   │   │   ├── feedback/                     # Feedback controllers
│   │   │   │   ├── rent/                         # Rental controllers
│   │   │   │   ├── AuthController.java           # Authentication
│   │   │   │   ├── CarViewController.java         # Public car viewing
│   │   │   │   └── StatisticsController.java     # Statistics
│   │   │   ├── service/                          # Business logic layer
│   │   │   │   ├── admin/                        # Admin services
│   │   │   │   ├── agency/                       # Agency services
│   │   │   │   ├── car/                          # Car services
│   │   │   │   ├── Customer/                     # Customer services
│   │   │   │   ├── feedback/                     # Feedback services
│   │   │   │   ├── rent/                         # Rental services
│   │   │   │   ├── EmailService.java             # Email service
│   │   │   │   ├── JWTUtils.java                 # JWT utilities
│   │   │   │   ├── NotificationService.java      # Notification service
│   │   │   │   ├── OurUserDetailsService.java    # User details service
│   │   │   │   └── UsersManagementService.java   # User management
│   │   │   ├── repository/                       # Data access layer
│   │   │   │   ├── admin/                        # Admin repositories
│   │   │   │   ├── agency/                       # Agency repositories
│   │   │   │   ├── Car/                          # Car repositories
│   │   │   │   ├── Customer/                     # Customer repositories
│   │   │   │   ├── feedback/                     # Feedback repositories
│   │   │   │   ├── rent/                         # Rental repositories
│   │   │   │   └── UsersRepo.java                # User repository
│   │   │   ├── entity/                           # JPA Entities
│   │   │   │   ├── Cars/                         # Car entities
│   │   │   │   ├── Rent/                         # Rental entities
│   │   │   │   ├── Users/                        # User entities
│   │   │   │   ├── Verification/                 # Verification entities
│   │   │   │   ├── Feedback/                     # Feedback entity
│   │   │   │   └── OurUsers.java                 # Base user entity
│   │   │   └── dto/                              # Data Transfer Objects
│   │   └── resources/
│   │       └── application.properties            # Application configuration
│   └── test/                                      # Test files
└── pom.xml                                        # Maven dependencies
```

### Frontend Structure
```
React/
├── public/                                        # Static assets
│   ├── images/                                   # Image assets
│   └── ...
├── src/
│   ├── api/                                      # API configuration
│   │   ├── axios.js                             # Axios instance with interceptors
│   │   └── fetchAllCars.js                      # Car fetching utilities
│   ├── components/                              # Reusable components
│   │   ├── Footer/                              # Footer component
│   │   ├── NavBar/                              # Navigation bar
│   │   ├── BookingCalendar.jsx                 # Calendar component
│   │   ├── CarCard.jsx                          # Car card component
│   │   ├── LoginForm.jsx                        # Login form
│   │   ├── RegisterForm.jsx                    # Registration form
│   │   └── RateCar.jsx                          # Rating component
│   ├── context/                                 # React Context
│   │   └── AuthContext.jsx                      # Authentication context
│   ├── pages/                                   # Page components
│   │   ├── Admin/                              # Admin pages
│   │   ├── Agency/                             # Agency pages
│   │   ├── Cars/                               # Car pages
│   │   ├── Customer/                           # Customer pages
│   │   ├── Home/                               # Home page components
│   │   ├── Orders/                             # Order pages
│   │   ├── Rents/                              # Rent pages
│   │   └── Services/                           # Service pages
│   ├── App.jsx                                 # Main app component with routes
│   ├── App.css                                 # Global styles
│   ├── index.jsx                               # Entry point
│   └── main.jsx                                # React root
├── package.json                                 # Dependencies
└── vite.config.js                              # Vite configuration
```

---

## 🚀 Setup & Installation

### Prerequisites
- **Java JDK 17+** (for backend)
- **Node.js 18+** and **npm** (for frontend)
- **MySQL 8.0+** (database)
- **Maven 3.6+** (or use included `mvnw`)
- **Git** (for cloning repository)

### Step 1: Clone the Repository
```bash
git clone <repository-url>
cd Car_Rental_Spring-boot_React-main
```

### Step 2: Database Setup

1. **Create MySQL Database**
```sql
CREATE DATABASE car_rental;
```

2. **Configure Database Connection**
   - Open `Spring Boot/src/main/resources/application.properties`
   - Update database credentials:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/car_rental?useSSL=false&serverTimezone=UTC
spring.datasource.username=root
spring.datasource.password=YOUR_PASSWORD
```

3. **Database Schema**
   - The schema will be auto-generated by Hibernate on first run (`spring.jpa.hibernate.ddl-auto=update`)
   - Alternatively, you can create tables manually using the entity definitions

### Step 3: Backend Setup

1. **Navigate to Backend Directory**
```bash
cd "Spring Boot"
```

2. **Build the Project** (Optional - Maven will build on run)
```bash
# Windows
.\mvnw.cmd clean install

# Linux/Mac
./mvnw clean install
```

3. **Configure Application Properties**
   - Ensure `server.port=8000` is set in `application.properties`
   - Configure JWT secret (if not using default)
   - Configure email settings (if using email notifications)

### Step 4: Frontend Setup

1. **Navigate to Frontend Directory**
```bash
cd React
```

2. **Install Dependencies**
```bash
npm install
```

3. **Configure API Base URL** (if needed)
   - Open `src/api/axios.js`
   - Verify `baseURL` is set to `http://localhost:8000`

---

## ▶️ Running the Project

### Option 1: Run Backend First, Then Frontend

#### Start Backend (Spring Boot)
```bash
# Navigate to backend directory
cd "Spring Boot"

# Windows
.\mvnw.cmd spring-boot:run

# Linux/Mac
./mvnw spring-boot:run
```

**Backend will start on:** `http://localhost:8000`

**Wait for:** "Started CarRentalApplication" message in console

#### Start Frontend (React)
```bash
# Open a new terminal
# Navigate to frontend directory
cd React

# Start development server
npm run dev
```

**Frontend will start on:** `http://localhost:5173`

### Option 2: Run Both in Parallel (Recommended)

**Terminal 1 (Backend):**
```bash
cd "Spring Boot"
.\mvnw.cmd spring-boot:run
```

**Terminal 2 (Frontend):**
```bash
cd React
npm run dev
```

### Verify Installation

1. **Backend Health Check**
   - Open browser: `http://localhost:8000/view/cars`
   - Should return JSON array (may be empty initially)

2. **Frontend Check**
   - Open browser: `http://localhost:5173`
   - Should see homepage

3. **Test Registration**
   - Navigate to registration page
   - Create a test account (Customer or Agency)
   - Verify account creation in database

---

## ⚙️ Configuration

### Backend Configuration (`application.properties`)

```properties
# Server Configuration
server.port=8000

# Database Configuration
spring.datasource.url=jdbc:mysql://localhost:3306/car_rental?useSSL=false&serverTimezone=UTC
spring.datasource.username=root
spring.datasource.password=YOUR_PASSWORD
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

# JPA/Hibernate Configuration
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=false
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.MySQLDialect
spring.jpa.properties.hibernate.format_sql=true

# JWT Configuration (if using custom secret)
# jwt.secret=your-secret-key-here

# Email Configuration (optional)
# spring.mail.host=smtp.gmail.com
# spring.mail.port=587
# spring.mail.username=your-email@gmail.com
# spring.mail.password=your-app-password
# spring.mail.properties.mail.smtp.auth=true
# spring.mail.properties.mail.smtp.starttls.enable=true
```

### Frontend Configuration

**API Base URL** (`src/api/axios.js`):
```javascript
const axiosInstance = axios.create({
    baseURL: "http://localhost:8000", // Backend URL
});
```

**CORS Configuration** (Backend - `CorsConfig.java`):
- Already configured to allow all origins for development
- For production, restrict to specific domains

---

## 🔒 Security Implementation

### Authentication Flow
1. **Login**: User submits credentials → Backend validates → Returns JWT token
2. **Token Storage**: Frontend stores token in `localStorage`
3. **Request Interceptor**: Axios automatically adds `Authorization: Bearer <token>` header
4. **Token Validation**: `JWTAuthFilter` validates token on each request
5. **Authorization**: `SecurityConfig` checks user role for endpoint access

### Security Features
- **Password Hashing**: BCrypt (via Spring Security)
- **JWT Tokens**: Stateless authentication
- **Role-Based Access**: Spring Security `@PreAuthorize` and endpoint matchers
- **CORS Protection**: Configured for allowed origins
- **SQL Injection Protection**: JPA parameterized queries
- **XSS Protection**: React automatically escapes user input

### Security Configuration (`SecurityConfig.java`)
```java
- Public endpoints: /auth/**, /public/**, /view/**, /error
- Protected endpoints: /agency/**, /customer/**, /admin/**
- JWT filter applied to all requests
- Password encoder: BCrypt
```

---

## 🐛 Troubleshooting

### Common Issues

#### 1. **Connection Refused Error**
**Problem**: Frontend cannot connect to backend
**Solution**:
- Verify backend is running on port 8000
- Check `application.properties` has `server.port=8000`
- Verify `axios.js` has correct `baseURL`

#### 2. **Database Connection Error**
**Problem**: Backend cannot connect to MySQL
**Solution**:
- Verify MySQL is running
- Check database credentials in `application.properties`
- Ensure database `car_rental` exists
- Check MySQL port (default 3306)

#### 3. **403 Forbidden Error**
**Problem**: Access denied on protected endpoints
**Solution**:
- Verify JWT token is present in localStorage
- Check token hasn't expired
- Verify user role matches endpoint requirements
- Check `SecurityConfig.java` for endpoint permissions

#### 4. **500 Internal Server Error**
**Problem**: Server error when creating/updating resources
**Solution**:
- Check backend console for error logs
- Verify all required fields are provided
- Check for duplicate unique constraints (license plate, VIN, email)
- Verify file uploads (images) are valid

#### 5. **CORS Error**
**Problem**: Cross-origin request blocked
**Solution**:
- Verify `CorsConfig.java` allows frontend origin
- Check backend CORS configuration
- Ensure `allowedOrigins` includes `http://localhost:5173`

#### 6. **Token Expired**
**Problem**: User logged out unexpectedly
**Solution**:
- Token expires after 24 hours (default)
- User must login again
- Implement token refresh mechanism (if needed)

#### 7. **Image Upload Issues**
**Problem**: Images not uploading or displaying
**Solution**:
- Verify `multipart/form-data` is used
- Check file size limits
- Verify image is appended to FormData correctly
- Check backend `MultipartFile` handling

### Debugging Tips

1. **Backend Logging**
   - Enable SQL logging: `spring.jpa.show-sql=true`
   - Check console for exception stack traces
   - Use `System.out.println()` for debugging (remove in production)

2. **Frontend Debugging**
   - Use browser DevTools (F12)
   - Check Network tab for API requests/responses
   - Check Console for JavaScript errors
   - Verify localStorage has token

3. **Database Debugging**
   - Use MySQL Workbench or command line to query database
   - Verify tables are created correctly
   - Check foreign key constraints

---

## 📝 Additional Notes

### Development vs Production

**Development**:
- CORS allows all origins
- Hibernate auto-creates/updates schema
- Detailed error messages
- SQL logging enabled (optional)

**Production**:
- Restrict CORS to specific domains
- Use database migrations (Flyway/Liquibase)
- Generic error messages
- Disable SQL logging
- Use HTTPS
- Secure JWT secret
- Environment-based configuration

### Performance Optimization

1. **Database Indexing**: Add indexes on frequently queried fields (email, licensePlate, VIN)
2. **Image Storage**: Consider storing images in file system or cloud storage (S3) instead of database
3. **Pagination**: Implement pagination for large result sets
4. **Caching**: Use Redis for session/token caching
5. **Lazy Loading**: Use `FetchType.LAZY` for relationships (already implemented)

### Future Enhancements

- Payment gateway integration
- Real-time notifications (WebSocket)
- Advanced search with Elasticsearch
- Image optimization and CDN
- Mobile app (React Native)
- Admin analytics dashboard with charts
- Email templates for notifications
- Two-factor authentication
- Social media login (OAuth)

---

## 📞 Support & Contact

For issues, questions, or contributions:
- Check existing issues in repository
- Create new issue with detailed description
- Include error logs and steps to reproduce

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).

---

**Last Updated**: December 2024
**Version**: 1.0.0
