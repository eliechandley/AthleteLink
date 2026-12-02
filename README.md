
# AthleteLink

### Find Your Game. Meet Your People. Play More.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-000000?logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?logo=mongodb&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Material UI](https://img.shields.io/badge/Material_UI-007FFF?logo=mui&logoColor=white)

## Overview

AthleteLink is a full-stack sports networking web application designed to connect athletes through local pickup games.

The platform simplifies the process of organizing sporting events by allowing users to discover sports fields, schedule activities, join existing games, and connect with other players in their community.

Built using the MERN stack, AthleteLink combines an interactive frontend, RESTful APIs, user authentication, and database management into a centralized platform for recreational sports.

## Application Preview

### Home Page
Discover AthleteLink and connect with your local sports community.
![Home Page](screenshots/home.png)

### Activity Feed
Explore available pickup games and join scheduled activities.
![Activity Feed](screenshots/feed.png)


### Field Discovery
Browse sports facilities and find your next game location.
![Fields Page](screenshots/fields.png)


### Field Details
Explore individual sports facilities and location information.
![Field Details](screenshots/field-details.png)


### Schedule a Game
Create pickup games by selecting a location, date, and time.
![Schedule Game](screenshots/schedule.png)


### User Profile
Manage personal information and account settings.
![User Profile](screenshots/profile.png)


### Authentication
Register an account or sign in to access the platform.
![Authentication](screenshots/auth.png)


## Features



### User Authentication
- User registration and login
- JSON Web Token (JWT) authentication
- Password hashing using bcrypt
- Protected routes and authorization middleware



### Game Management
- Create and schedule pickup games
- Select game locations, dates, and times
- Discover and join existing activities
- Edit and manage scheduled activities



### Field Discovery
- Browse sports fields across New York
- Search available field locations
- View field names and address information
- Select sports facilities when scheduling games
- Google Maps integration in development



### User Profiles
- View and manage personal profiles
- Update account information
- Upload profile pictures
- Delete user accounts

## Technology Stack

| Category | Technologies |
|----------|-------------|
| Frontend | React.js, JavaScript, HTML5, CSS3 |
| UI Libraries | Material UI, Bootstrap |
| Routing | React Router |
| State Management | React Context API, React Hooks |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcrypt |
| File Uploads | Multer |
| Mapping | Google Maps API |
| Version Control | Git, GitHub |

## System Architecture

The application follows a client-server architecture.

```mermaid
flowchart TD
    A[User] --> B[React Frontend]
    B -->|HTTP Requests| C[Express REST API]
    C --> D[Authentication Middleware]
    C --> E[Mongoose ODM]
    E --> F[(MongoDB Database)]
    C --> G[File Upload Management]
    B --> H[Google Maps API]
```

The React frontend handles user interaction and communicates with the Express backend through RESTful API requests. The backend manages authentication, application logic, database operations, and file uploads.

## Project Structure

```text
AthleteLink/
├── fields-backend/
│   ├── middlewear/
│   ├── models/
│   │   ├── activity_model.js
│   │   ├── fields_model.js
│   │   └── user_model.js
│   ├── routes/
│   │   ├── activity_route.js
│   │   ├── auth_route.js
│   │   ├── field_route.js
│   │   └── user_route.js
│   ├── uploads/
│   ├── server.js
│   └── package.json
│
├── fields-frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## API Overview

| Endpoint | Description |
|----------|-------------|
| `/auth` | User authentication |
| `/api/users` | User account and profile management |
| `/api/soccer/fields` | Sports field information |
| `/api/activities` | Pickup game and activity management |

## Database Design

The application uses MongoDB with Mongoose to manage three primary data entities:

- **Users:** Account information, authentication credentials, and user profiles.
- **Fields:** Sports facility names, addresses, cities, states, and ZIP codes.
- **Activities:** Scheduled sporting events, organizers, locations, and participation information.

## Getting Started

### Prerequisites

- Node.js
- npm
- MongoDB or MongoDB Atlas
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/eliechandley/AthleteLink.git
cd AthleteLink
```

### 2. Configure the Backend

```bash
cd fields-backend
npm install
```

Create a `.env` file inside the backend directory with the following variables:

```env
PORT=8080
CONNECTION_URL=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Start the backend server:

```bash
npm start
```

The backend runs at:

http://localhost:8080

### 3. Configure the Frontend

Open a separate terminal from the project root:

```bash
cd fields-frontend
npm install
npm start
```

The frontend runs at:

http://localhost:3000

Additional configuration may be required for Google Maps functionality.

### 4. Configure the Database

Connect the application to a MongoDB database and populate the fields collection with sports facility data.

Ensure the field IDs used by the frontend match the corresponding MongoDB documents.

## Future Improvements

- Complete dynamic field mapping and geolocation
- Location-based game discovery
- Dynamic field selection from the database
- Real-time game notifications
- Player messaging and communication
- Improved mobile responsiveness
- Automated frontend and backend testing
- Cloud deployment and CI/CD integration

## Project Purpose

AthleteLink was developed to address the challenges associated with organizing recreational sports activities and finding local players.

The project demonstrates practical experience with full-stack application development, REST API design, authentication, database modeling, frontend development, and client-server communication.
