# Meetora – Real-Time Video Conferencing Platform

Meetora is a full-stack real-time video conferencing application built using the MERN stack. It allows users to create and join meeting rooms, communicate through live audio and video, share their screens, and exchange messages with other participants.

## Features

- User Registration and Login
- Real-Time Audio and Video Conferencing
- Dynamic Meeting Rooms
- Microphone and Camera Controls
- Screen Sharing
- Real-Time Chat
- Multiple Participant Support
- Meeting History
- WebRTC Peer-to-Peer Communication
- Socket.IO Signaling and Real-Time Events

## Technologies Used

**Frontend:** React.js, JavaScript, Material UI, CSS

**Backend:** Node.js, Express.js

**Database:** MongoDB, Mongoose

**Real-Time Communication:** Socket.IO

**Video Conferencing:** WebRTC, STUN Server

**Other Tools:** Axios, React Router, bcrypt, Git, GitHub

## Application Routes

### Frontend Routes

| Method | Route | Description |
|---|---|---|
| GET | `/` | Landing Page |
| GET | `/auth` | User Authentication |
| GET | `/home` | Home Dashboard |
| GET | `/history` | Meeting History |
| GET | `/:url` | Dynamic Video Meeting Room |

### Backend API Routes

Base URL: `/api/v1/users`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/login` | Authenticate an existing user |
| POST | `/register` | Register a new user |
| POST | `/add_to_activity` | Add a meeting to user history |
| GET | `/get_all_activity` | Retrieve meeting history |

### Socket.IO Events

| Event | Direction | Description |
|---|---|---|
| `join-call` | Client → Server | Join a meeting room |
| `user-joined` | Server → Client | Notify when a participant joins |
| `user-left` | Server → Client | Notify when a participant leaves |
| `signal` | Both | Exchange WebRTC signaling data |
| `chat-message` | Both | Exchange real-time chat messages |

## How It Works

### 1. User Authentication
Users can register and log in using their credentials. Passwords are hashed using bcrypt, and successful login generates an authentication token.

### 2. Meeting Room Management
Users enter a username and connect to a meeting room through a dynamic URL. Socket.IO manages participant connections and room-related events.

### 3. WebRTC Communication
WebRTC establishes peer-to-peer connections between participants for real-time audio and video streaming. Socket.IO exchanges Session Description Protocol (SDP) information and ICE candidates to establish these connections.

A Google STUN server is configured to assist in discovering network connectivity information.

### 4. Audio and Video Controls
Participants can enable or disable their microphone and camera during a meeting.

### 5. Screen Sharing
The browser's Screen Capture API (`getDisplayMedia`) allows participants to share their screens with other meeting participants.

### 6. Real-Time Chat
Participants can exchange messages within the meeting room using Socket.IO events.

### 7. Meeting History
Meeting activity is stored in MongoDB and can be retrieved for individual users through the meeting history functionality.

## Installation and Setup

### Prerequisites
- Node.js
- npm
- MongoDB

### 1. Clone the Repository

```bash
git clone https://github.com/Akshat0731/Meetora-Real-Time-Video-Conferencing-Platform.git
cd Meetora-Real-Time-Video-Conferencing-Platform
```

### 2. Setup Backend

```bash
cd BACKEND
npm install
npm start
```

The backend runs on:

```text
http://localhost:8000
```

MongoDB connection:

```text
mongodb://127.0.0.1:27017/meetora
```

### 3. Setup Frontend

Open another terminal:

```bash
cd FRONTEND
npm install
npm start
```

The frontend runs on the React development server, usually:

```text
http://localhost:3000
```

## Database Models

### User
Stores user account information:

- name
- username
- password
- token

### Meeting
Stores user meeting activity, including the associated user and meeting code.

## Project Structure

```text
Meetora/
│
├── BACKEND/
│   ├── src/
│   │   ├── controllers/
│   │   │   ├── socketManager.js
│   │   │   └── userControllers.js
│   │   │
│   │   ├── models/
│   │   │   ├── userModel.js
│   │   │   └── meetingModel.js
│   │   │
│   │   ├── routes/
│   │   │   └── usersRoute.js
│   │   │
│   │   └── app.js
│   │
│   └── package.json
│
├── FRONTEND/
│   ├── src/
│   │   ├── components/
│   │   ├── contexts/
│   │   │   └── AuthContext.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── landing.jsx
│   │   │   ├── authentication.jsx
│   │   │   ├── home.jsx
│   │   │   ├── history.jsx
│   │   │   └── VideoMeet.jsx
│   │   │
│   │   ├── styles/
│   │   ├── App.js
│   │   └── environment.js
│   │
│   └── package.json
│
└── README.md
```

## Learning Outcomes

- Understanding WebRTC and peer-to-peer communication.
- Implementing real-time event-driven communication using Socket.IO.
- Managing multiple participants in video conferencing rooms.
- Integrating audio, video, and screen-sharing functionality.
- Building REST APIs using Express.js and MongoDB.
- Managing user authentication and application state in React.

## Author

Akshat

[GitHub Repository](https://github.com/Akshat0731/Meetora-Real-Time-Video-Conferencing-Platform)
