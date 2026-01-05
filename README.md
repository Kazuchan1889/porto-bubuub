# Portfolio Landing Page

A modern and attractive portfolio landing page built with React and Tailwind CSS.

## Features

- ✨ Modern design with gradient backgrounds
- 🎨 Beautiful animations and transitions
- 📱 Fully responsive layout
- 🧭 Smooth navigation with navbar
- 🎯 Hero section with photo, name, and skills
- 🌟 Custom Tailwind animations

## Technologies Used

- React 18
- TypeScript
- Tailwind CSS
- Custom animations

## Getting Started

### Prerequisites

Make sure you have Node.js and npm installed on your system.

### Installation

1. Clone the repository or download the files
2. Navigate to the project directory
3. Install dependencies:

```bash
npm install
```

### Running the Application

Start the development server:

```bash
npm start
```

The application will open in your browser at `http://localhost:3000`.

### Building for Production

To create a production build:

```bash
npm run build
```

## Customization

### Changing User Information

Edit the `src/components/Hero.tsx` file to update:
- Name (line 10)
- Title/Role (line 16)
- Description (line 20-23)
- Skills array (line 27)

### Adding Your Photo

Replace the placeholder profile image in `src/components/Hero.tsx` with your actual photo by:
1. Adding your image to the `public` folder
2. Updating the image source in the Hero component

### Customizing Colors

Modify the Tailwind classes in the components to change colors, or update the `tailwind.config.js` file for custom color schemes.

## File Structure

```
src/
├── components/
│   ├── Navbar.tsx     # Navigation component
│   └── Hero.tsx       # Hero section component
├── App.tsx            # Main app component
├── index.tsx          # App entry point
└── index.css          # Global styles and Tailwind imports

public/
└── index.html         # HTML template
```

## License

This project is open source and available under the [MIT License](LICENSE).
