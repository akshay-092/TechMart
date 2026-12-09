<div align="center">
  <h1>TechMart</h1>
  <p>
    A modern multi-vendor e-commerce platform built with Next.js 15 and Tailwind CSS.
  </p>
</div>

---

## 📸 Screenshots

<div align="center">
  <table>
    <tr>
      <td align="center"><strong>Home Page</strong></td>
      <td align="center"><strong>Shop Page</strong></td>
      <td align="center"><strong>Vendor Dashboard</strong></td>
    </tr>
    <tr>
      <td><img src="images/home.png" alt="Home Page" width="300"/></td>
      <td><img src="images/shop.png" alt="Shop Page" width="300"/></td>
      <td><img src="images/vendor-dashboard.png" alt="Vendor Dashboard" width="300"/></td>
    </tr>
  </table>
</div>

---

## ✨ Features

- **Multi-Vendor Architecture** — Multiple vendors can register, manage products, and sell on one platform
- **Customer Storefront** — Clean, responsive UI for browsing and purchasing
- **Vendor Dashboard** — Manage products, track orders, view analytics
- **Admin Panel** — Oversee vendors, products, and platform operations

## 🛠️ Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Styling:** Tailwind CSS v4
- **State Management:** Redux Toolkit
- **Icons:** Lucide React
- **Language:** React 19

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## 📁 Project Structure

```
app/
  (public)/       # Customer-facing pages
  admin/          # Admin panel pages
  store/          # Vendor dashboard pages
components/       # Reusable UI components
assets/           # Static assets & dummy data
```

## 🔧 Environment Variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_CURRENCY_SYMBOL=$
```

---

Built with ❤️ using Next.js and Tailwind CSS