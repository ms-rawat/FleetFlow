# FleetFlow

FleetFlow is a full-stack project management application designed to streamline workflow and task tracking. It features a modern, responsive user interface and a robust backend API.

## 🚀 Features

- **Project Management Dashboard**: Visualize and manage projects effectively.
- **Task Cards**: Organize tasks with detailed cards.
- **Theme Toggle**: Switch between light and dark modes (powered by Radix UI).
- **Sidebar Navigation**: easy access to different sections of the app.
- **Authentication**: Secure login and registration flows (JWT & bcrypt).

## 🛠️ Tech Stack

### Client (Frontend)
- **Framework**: [React 19](https://react.dev/) with [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **UI Components**: [Radix UI](https://www.radix-ui.com/) & [Lucide React](https://lucide.dev/) (Icons)
- **State Management**: [Redux Toolkit](https://redux-toolkit.js.org/)
- **API Client**: [Apollo Client](https://www.apollographql.com/docs/react/) (GraphQL)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Forms**: Formik & Yup

### Server (Backend)
- **Runtime**: Node.js & [Express](https://expressjs.com/)
- **Database**: MongoDB with [Mongoose](https://mongoosejs.com/)
- **API**: GraphQL ([Apollo Server](https://www.apollographql.com/docs/apollo-server/))
- **Auth**: JWT (JSON Web Tokens)

## 📂 Project Structure

\`\`\`
FleetFlow/
├── client/     # React Frontend Application
├── server/     # Node.js/Express Backend API
└── ...
\`\`\`

## 🏁 Getting Started

### Prerequisites
- Node.js (v18 or higher recommended)
- MongoDB (Local instance or Atlas URI)

### Installation

1.  **Clone the repository:**
    \`\`\`bash
    git clone <repository_url>
    cd FleetFlow
    \`\`\`

2.  **Install Client Dependencies:**
    \`\`\`bash
    cd client
    npm install
    \`\`\`

3.  **Install Server Dependencies:**
    \`\`\`bash
    cd ../server
    npm install
    \`\`\`

### Running the Application

1.  **Start the Backend Server:**
    \`\`\`bash
    cd server
    # Ensure you have your .env file set up with DB_URI and other secrets
    npm start # (or create a dev script if not present: node index.js)
    \`\`\`

2.  **Start the Client Development Server:**
    \`\`\`bash
    cd client
    npm run dev
    \`\`\`

    The client will typically run on \`http://localhost:5173\`.

## 🤝 Contributing
Contributions, issues, and feature requests are welcome!

## 📝 License
This project is licensed under the [ISC](https://opensource.org/licenses/ISC) license.
