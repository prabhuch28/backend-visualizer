# BackEndVis: Visualize the Backend, Master the Code

BackEndVis is an interactive web application designed to help developers learn, build, and debug backend systems with unprecedented clarity. It translates complex backend concepts into simple, interactive visualizations and provides AI-powered tools to accelerate learning and development.

## ✨ Key Features

This platform offers a suite of tools designed to demystify backend development:

*   **Interactive Playground**: A drag-and-drop canvas to visually construct and understand backend logic flows, from API endpoints to database queries.
*   **AI-Powered Concept Simplifier**: Enter any complex backend topic (like "database indexing" or "JWT authentication") and get a simplified explanation tailored to your level of expertise (Beginner, Intermediate, or Advanced).
*   **AI Code Story Generator**: Paste in a block of code and have our AI explain what it does in the form of a simple story, available in multiple languages including English, Spanish, French, German, Gujarati, Telugu, and Kannada.
*   **AI API Visualizer**: Generate symbolic, text-based diagrams from your backend route definitions to visualize the execution flow of your APIs.
*   **Visual Tutorials**: Step-by-step, visually-guided tutorials on core backend concepts like REST APIs, authentication, and databases.
*   **Personalized Dashboard**: Track your learning progress, including concepts learned, tutorials completed, and playground activities.
*   **Todo List**: A simple and integrated task manager to keep track of your learning goals.
*   **Comprehensive Documentation**: An embedded guide covering fundamental backend development concepts.

## 🛠️ Tech Stack

*   **Framework**: [Next.js](https://nextjs.org/) (App Router)
*   **Language**: [TypeScript](https://www.typescriptlang.org/)
*   **AI/Generative**: [Google's Genkit](https://firebase.google.com/docs/genkit) with Gemini models
*   **UI Components**: [ShadCN UI](https://ui.shadcn.com/)
*   **Styling**: [Tailwind CSS](https://tailwindcss.com/)
*   **Drag & Drop**: [react-beautiful-dnd](https://github.com/atlassian/react-beautiful-dnd)
*   **Authentication (Mock)**: Simulates Firebase Auth flow

## 🚀 Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

*   Node.js (version 20.x or higher)
*   npm or yarn

### Installation & Running Locally

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/YOUR_USERNAME/YOUR_REPOSITORY_NAME.git
    cd YOUR_REPOSITORY_NAME
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Set up environment variables:**
    Create a file named `.env` in the root of your project and add your Google AI API key.
    ```
    GEMINI_API_KEY=YOUR_GEMINI_API_KEY
    ```

4.  **Run the development server:**
    The application and the Genkit AI flows run on separate processes.

    *   **In your first terminal**, start the Next.js frontend:
        ```bash
        npm run dev
        ```
        This will start the web application, typically on `http://localhost:9002`.

    *   **In a second terminal**, start the Genkit AI server:
        ```bash
        npm run genkit:dev
        ```
        This will start the Genkit development server, allowing the AI features to work.

Now you can open your browser and navigate to `http://localhost:9002` to see the application in action!
