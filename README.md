**How to Run**

1. Clone or navigate to the project directory

git clone <https://github.com/Romasssshka96/storrybook>


2. Install dependencies

npm install
# or
pnpm install
# or
yarn install


3. Start the development server

npm run dev


4. Start Storybook

npm run storybook

 Storybook opens at: http://localhost:6006
------------------------------------------------


# Independent UI Components Demo

A lightweight React demo showcasing three reusable, self-contained UI components built with **Vite + TypeScript , fully compatible with **Storybook** for documentation and testing.

No external UI libraries — pure HTML, CSS, and React.

---

##  Components

1. **Sidebar**
- A right-side sliding navigation menu.
- Opens/closes via hamburger button in the top-right corner.
- Built with pure CSS (no JavaScript for toggle animation) 
- Smooth transition with overlay background.

States (screenshots included):
![Sidebar def](screenshots/sideBar_default.png)
![Sidebar def](screenshots/sideBar_long.png)


---

### 2. **Toast Notification**
- A non-intrusive message that appears on page load.
- Automatically disappears after 5 seconds.
- Positioned at the botom-right corner with subtle fade-in/out animation.

States (screenshots included):
![Sidebar def](screenshots/toast_default.png)
![Sidebar def](screenshots/toast_err.png)

---

### 3. **Password Input**
- A secure text input with built-in toggle for password visibility.
- Includes a "clear" button (×) when value is present.
- Fully accessible (aria-labels, keyboard support).

States (screenshots included):
![Sidebar def](screenshots/pas_default.png)
![Sidebar def](screenshots/pas_uncontrol.png)

---

## 🖼️ Screenshots
Each component is documented with two visual states in the `screenshots/` folder:



# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
# storrybook
