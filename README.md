# Smart Kirana Platform 🏪

Welcome to the **Smart Kirana Platform**! This is a modern, high-performance web application designed to help local Kirana (grocery) store owners run their businesses like a tech company. 

Built with state-of-the-art technologies, this platform goes beyond a simple storefront by integrating AI-driven store layout optimizations, real-time foot traffic simulations, and comprehensive inventory analytics.

---

## 🌟 Key Features

1. **Intelligent Storefront**
   - **Dynamic Product Catalog**: Browse, filter, and search through various categories (Grains, Dairy, Snacks, etc.) with a beautiful dark-mode UI.
   - **Smooth Cart Experience**: A fully animated, slide-out Cart Drawer with real-time subtotal calculations and quantity management.
   
2. **Dashboard & Analytics**
   - **Real-Time KPIs**: Track Monthly Revenue, Daily Orders, Active Products, and New Customers.
   - **Interactive Charts**: Visualize 30-day revenue trends using high-performance responsive Line Charts.
   - **Inventory Management**: Track stock levels, SKUs, and product statuses (In Stock, Low Stock, Out of Stock).

3. **🧠 Layout Intelligence (Core Module)**
   - **Interactive Canvas**: Mathematically modeled 12x8 layout grid representing the physical store floor plan.
   - **Foot-Traffic Simulation**: A custom-built physics engine simulating real customer movement patterns navigating obstacles to reach high-demand items.
   - **Heatmap Analytics**: Spatial tracking data visualizes store bottlenecks and dead-zones via translucent radial-gradient heatmaps.
   - **AI Optimizer**: Automatically detects flow bottlenecks and provides one-click optimization suggestions that instantly rearrange the store's digital hardware.

---

## 🛠 Tech Stack

- **Core framework**: [Next.js v16](https://nextjs.org/) & [React v19](https://react.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Charts**: [Recharts](https://recharts.org/)
- **State/Hooks**: [Zustand](https://github.com/pmndrs/zustand)

---

## 🚀 Getting Started

Ensure you have [Node.js](https://nodejs.org/) installed on your machine.

1. **Navigate to the project directory**:
   ```bash
   cd smart-kirana-platform
   ```

2. **Install the dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000) to view the application.

---

## 📂 Project Structure Highlights

- `src/app/` - Next.js App Router layout and pages (Dashboard, Products, Home).
- `src/components/ui/` - Reusable interface components (Cards, Badges, Buttons, CartDrawer).
- `src/components/layout/` - Global navigational components (Navbar, Sidebar, Footer).
- `src/components/layout-intelligence/` - Complex logic for the AI Layout Canvas, Draggable Items, and simulation loop.
- `src/lib/` - Shared utilities, motion configurations, and mock data.

---

*Designed and developed specifically for local store owners to scale their operations securely and beautifully.*
