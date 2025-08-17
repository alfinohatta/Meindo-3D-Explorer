# Meindo 3D Explorer

This is a single-page marketing website for "Meindo Elang Indah," a leading EPCI (Engineering, Procurement, Construction, and Installation) company. The site features a modern, vibrant design with interactive 3D elements to create an immersive and engaging user experience.

## Tech Stack

This project is built with a modern, component-based architecture using the following technologies:

-   **Framework**: [Next.js](https://nextjs.org/) (v15) - A React framework for building server-rendered and statically-generated web applications.
-   **Language**: [TypeScript](https://www.typescriptlang.org/) - A statically-typed superset of JavaScript that enhances code quality and maintainability.
-   **UI Components**: [ShadCN/UI](https://ui.shadcn.com/) - A collection of beautifully designed, accessible, and customizable React components.
-   **Styling**: [Tailwind CSS](https://tailwindcss.com/) - A utility-first CSS framework for rapid UI development.
-   **3D Graphics**: [Three.js](https://threejs.org/) - A cross-browser JavaScript library and API used to create and display animated 3D computer graphics in a web browser.
-   **Linting & Formatting**: ESLint and Prettier (integrated with Next.js).

## Project Structure

The project follows the standard Next.js App Router structure:

```
.
├── src
│   ├── app                 # Main application routes and pages
│   │   ├── globals.css     # Global CSS styles and Tailwind directives
│   │   ├── layout.tsx      # Root layout component
│   │   └── page.tsx        # The main entry point for the home page
│   ├── components
│   │   ├── common          # Shared components (e.g., 3D placeholder)
│   │   ├── layout          # Layout components (header, footer)
│   │   ├── sections        # Components for each section of the landing page
│   │   └── ui              # UI components from ShadCN
│   ├── hooks               # Custom React hooks
│   └── lib                 # Utility functions
├── public                  # Static assets (images, fonts, etc.)
├── next.config.ts          # Next.js configuration
├── package.json            # Project dependencies and scripts
└── tsconfig.json           # TypeScript configuration
```

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

You need to have [Node.js](https://nodejs.org/) (v18 or later) and npm installed on your machine.

### Installation

1.  **Clone the repository:**
    ```bash
    git clone <your-repository-url>
    cd <project-directory>
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

### Running the Development Server

To start the development server, run the following command:

```bash
npm run dev
```

This will start the application in development mode with hot-reloading enabled. Open [http://localhost:9002](http://localhost:9002) to view it in your browser.

### Building for Production

To create a production-ready build of the application, run:

```bash
npm run build
```

This will generate an optimized build in the `.next` directory.

### Running in Production Mode

To start the application in production mode, first build the project, then run:

```bash
npm run start
```

This will serve the optimized application on `http://localhost:3000`.
