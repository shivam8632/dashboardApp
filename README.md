# Dashboard App (Next.js + TailwindCSS)

This is a **Next.js 14+ (App Router)** project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).  
The project includes **dynamic charts, responsive tables, a live chat UI, and custom theming with TailwindCSS + CSS variables**.

---

## Features Implemented

- **Dark / Light mode theme** using CSS variables and Tailwind.
- **Reusable color system** (`--color-primary`, `--color-accent`, `--color-border`, etc.).
- **Responsive tables** with horizontal scrolling on mobile.
- **Search, sorting, and pagination** for data tables.
- **Custom hover effects** using Tailwind transitions.
- **Line & Pie charts** using Chart.js (with dynamic theme colors).
- **Chat UI** using [`react-chat-elements`](https://www.npmjs.com/package/react-chat-elements).
- **Date range pickers** styled for dark/light themes.
- **Clean dashboard cards** using Tailwind's grid system.

---

## Packages Used

- **Core**:  
  - [`next`](https://nextjs.org) – React framework  
  - [`react`](https://react.dev) – UI library  
  - [`tailwindcss`](https://tailwindcss.com) – utility-first CSS  

- **Charts**:  
  - [`chart.js`](https://www.chartjs.org/) + [`react-chartjs-2`](https://react-chartjs-2.js.org/)  

- **Chat UI**:  
  - [`react-chat-elements`](https://www.npmjs.com/package/react-chat-elements)  
  - **Note:** You may need to install using:  
    ```bash
    npm install --legacy-peer-deps
    # or
    npm install --force
    ```

- **Icons**:  
  - [`@mui/icons-material`](https://mui.com/material-ui/material-icons/) – for pagination arrows and icons.  

---

## Installation & Getting Started

1. Install dependencies:
   ```bash
   npm install
   # If you face peer dependency issues with react-chat-elements:
   npm install --legacy-peer-deps
   # or
   npm install --force

