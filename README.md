# Mountains and all.

A playful, interactive travel community website built with React, TypeScript, and Tailwind CSS.

## 🚀 Project Overview

"Mountains and all" is a modern web application designed to share travel stories, photos, and connect with nature lovers. It features a unique, playful design language with earthy tones (`#FAF5F0`, `#101211`, `#3B2414`) and rich interactive elements powered by Framer Motion.

## 🛠️ Tech Stack

- **Framework**: [React](https://react.dev/) (v18+) with [Vite](https://vitejs.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Routing**: [React Router](https://reactrouter.com/)
- **Icons**: [Lucide React](https://lucide.dev/)

## 📂 Folder Structure

```
src/
├── components/         # Reusable UI components
│   ├── common/         # Global components (Navbar, Footer)
│   └── ui/             # Generic UI elements (Buttons, Inputs)
├── data/               # Static data files (simulating CMS)
├── features/           # Feature-specific components
│   ├── home/           # Components for Home page
│   └── gallery/        # Components for Gallery (Albums, PhotoGrid)
├── lib/                # Utility functions (cn, etc.)
├── pages/              # Main page views (Home, Gallery, Blog, About)
└── types/              # TypeScript type definitions
```

## ✨ Key Features

- **Playful Design**: Custom color palette and quirky typography (`Bowlby One SC`, `Nunito`).
- **Interactive Navbar**: Smart navigation that hides on scroll down to maximize viewing area.
- **Album Gallery**: A two-level gallery system (Albums -> Photos) with a custom lightbox.
- **Scroll Animations**: Elements reveal themselves smoothly as you scroll down the page.
- **Responsive**: Fully optimized for mobile, tablet, and desktop devices.

## 🏃‍♂️ Getting Started

1.  **Clone the repository**

    ```bash
    git clone <repository-url>
    cd mountains-and-all
    ```

2.  **Install dependencies**

    ```bash
    npm install
    ```

3.  **Start the development server**

    ```bash
    npm run dev
    ```

4.  **Build for production**
    ```bash
    npm run build
    ```

## 🎨 Customization

- **Colors & Fonts**: Defined in `tailwind.config.js` (or `index.css` via CSS variables).
- **Data**: You can update the gallery albums in `src/data/albums.ts`.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
