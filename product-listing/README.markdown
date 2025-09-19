# Product Listing Page

## Description

This is a simple Product Listing Page built with React and Vite. It fetches product data from the Fake Store API (https://fakestoreapi.com/products) and displays it in a responsive grid layout. The page includes a search bar to filter products by their titles. Each product card shows the image, title, and price.

The application is designed to be responsive, working well on both desktop and mobile devices. Styling is handled using Tailwind CSS for a clean and modern look.

## Features

- Fetches and displays products from a dummy API.
- Responsive grid layout for product cards.
- Search functionality to filter products by name.
- Reusable ProductCard component.
- Clean and readable code structure.

## Technologies Used

- **React**: JavaScript library for building user interfaces.
- **Vite**: Next-generation frontend tooling for fast development.
- **Tailwind CSS**: Utility-first CSS framework for styling.
- **Fake Store API**: Dummy API for product data.

## Installation

To set up the project locally, follow these steps:

1. Clone the repository (or create a new one if starting from scratch):
   ```bash
   git clone https://github.com/your-username/product-listing.git
   cd product-listing
   ```

2. If starting a new Vite project:
   ```bash
   npm create vite@latest product-listing -- --template react
   cd product-listing
   npm install
   ```

3. Install Tailwind CSS and its dependencies:
   ```bash
   npm install -D tailwindcss postcss autoprefixer
   npx tailwindcss init -p
   ```

4. Configure `tailwind.config.js`:
   ```javascript
   /** @type {import('tailwindcss').Config} */
   export default {
     content: [
       "./index.html",
       "./src/**/*.{js,ts,jsx,tsx}",
     ],
     theme: {
       extend: {},
     },
     plugins: [],
   }
   ```

5. Update `src/index.css` with Tailwind directives:
   ```css
   @import "tailwindcss";
   ```

6. Replace or add the necessary files (`index.html`, `src/main.jsx`, `src/App.jsx`, `src/ProductCard.jsx`) as provided in the project code.

## Usage

1. Start the development server:
   ```bash
   npm run dev
   ```

2. Open your browser and navigate to the provided local URL (e.g., `http://localhost:5173`).

3. Use the search bar to filter products by entering keywords from the product titles.

## Project Structure

- `index.html`: The main HTML file.
- `src/main.jsx`: Entry point for the React application.
- `src/App.jsx`: Main component handling data fetching, search, and rendering the product grid.
- `src/ProductCard.jsx`: Reusable component for displaying individual product cards.
- `src/index.css`: Global styles including Tailwind CSS.

## Contributing

Contributions are welcome! Feel free to open an issue or submit a pull request for any improvements or bug fixes.

## License

This project is licensed under the MIT License.