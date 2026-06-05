# Social Media Platform

A full-stack Social Media Platform built using **Node.js, Express.js, MongoDB, HTML, CSS, and JavaScript**. This application allows users to create accounts, log in securely, create posts with images, and interact with content through likes and comments.

## Features

### User Authentication

* User Registration
* User Login
* Secure Password Encryption using BCrypt
* User Logout
* Session Management

### Social Features

* Create Posts
* Upload Images
* View Posts
* Like Posts
* Comment on Posts
* User Feed

### User Interface

* Dark Theme (Black Background)
* Responsive Design
* Simple and User-Friendly Navigation

## Technologies Used

### Frontend

* HTML5
* CSS3
* JavaScript

### Backend

* Node.js
* Express.js

### Database

* MongoDB
* Mongoose

### Additional Packages

* bcrypt
* express-session
* multer

## Project Structure

```text
social-media-platform/
│
├── models/
│   ├── User.js
│   └── Post.js
│
├── public/
│   ├── login.html
│   ├── register.html
│   ├── home.html
│   ├── style.css
│   └── script.js
│
├── uploads/
│
├── server.js
├── package.json
└── README.md
```

## Installation

### Clone Repository

```bash
git clone https://github.com/yourusername/social-media-platform.git
```

### Navigate to Project Folder

```bash
cd social-media-platform
```

### Install Dependencies

```bash
npm install
```

### Start MongoDB

```bash
mongod
```

### Run Application

```bash
node server.js
```

## Access Application

Open your browser and visit:

```text
http://localhost:5000
```

## Usage

### Register

1. Open Register Page.
2. Enter Name, Email, and Password.
3. Click Create Account.

### Login

1. Enter Registered Email and Password.
2. Click Login.

### Create Post

1. Write a caption.
2. Select an image.
3. Click Post.

### Interact

* Like posts.
* Comment on posts.
* View uploaded content.

## Security Features

* Password Hashing using BCrypt.
* Session-Based Authentication.
* Protected Routes.
* Duplicate Email Prevention.

## Future Enhancements

* User Profiles
* Follow/Unfollow System
* Notifications
* Real-Time Chat
* Video Upload Support
* Story Feature
* Trending Posts
* Search Users
* Email Verification
* Forgot Password Functionality

## Learning Outcomes

This project helped in understanding:

* Full Stack Web Development
* Authentication and Authorization
* MongoDB Database Operations
* File Upload Handling
* Session Management
* REST API Development
* Frontend and Backend Integration

## Author

**B. Hamsavalli**

B.Tech Computer Science Engineering

KL University

