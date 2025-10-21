# 🛍️ FakeStore Labs — Learning Project (Bab × Beb)

**Goal:** Learn and master API integration, React hooks, and reusable architecture  
using the [FakeStore API](https://fakestoreapi.com).  
**Stack:** Next.js 14 • TypeScript • Axios • CSS Modules • Context API  
**Duration:** ~2 months (flexible — with explanations & code rewrites)

---

## 🧭 Project Overview

| Folder | Description |
|--------|--------------|
| `app/` | Routes: `/products`, `/cart`, `/auth`, `/users` |
| `src/lib/` | axios instance, format helpers |
| `src/hooks/` | reusable custom hooks (`useToggle`, `useDebounce`, etc.) |
| `src/context/` | global providers (Theme, Cart) |
| `src/components/` | UI building blocks (ProductCard, Skeleton, Toast...) |

---

## ✅ Progress Roadmap

### 📅 WEEK 1–2: **Products Foundation**
**Focus:** axios, useEffect, useRef, sorting, filtering, grouping

- [x] initialize Next.js app + folder structure  
- [x] setup `src/lib/api.ts`, `src/types/fakestore.ts`  
- [x] fetch products with `AbortController`  
- [x] implement `filter`, `sort`, `useDeferredValue`, `useMemo`  
- [x] group products by category (`new Map`)  
- [ ] create `ProductCard` with CSS module  
- [ ] polish design (dark mode, hover scale)

🧠 *Concepts:* `useEffect(() => {...}, [])`, cleanup, derived vs source state

---

### 📅 WEEK 3–4: **Product Details & Categories**
**Focus:** routing, params, reuse of axios helpers

- [ ] dynamic route `/products/[id]` (single product view)  
- [ ] related products (same category)  
- [ ] `/categories` page (list + category fetch)  
- [ ] loading skeleton + “back” navigation  

🧠 *Concepts:* `useParams`, `useRouter`, conditional rendering, component reuse

---

### 📅 WEEK 5–6: **Cart System (Local)**
**Focus:** state + derived data + persistence

- [ ] create `CartContext` (with `useState` or `useReducer`)  
- [ ] helpers: `addToCart`, `removeFromCart`, `getTotalPrice`, `clearCart`  
- [ ] `/cart` page with totals and item counts  
- [ ] persist to `localStorage`  
- [ ] toast notifications  

🧠 *Concepts:* Context API, custom hooks, localStorage persistence

---

### 📅 WEEK 7: **Auth & Server Carts**
**Focus:** axios instance + interceptors + backend simulation

- [ ] `/auth/login` page (`POST /auth/login`)  
- [ ] store token securely (localStorage)  
- [ ] axios interceptor for `Authorization` header  
- [ ] use `/carts` (GET/POST/PUT/DELETE)  
- [ ] sync local ↔ server cart (optimistic update)  

🧠 *Concepts:* Axios interceptors, protected routes, optimistic UI

---

### 📅 WEEK 8: **Users & Final Polish**
**Focus:** tables, a11y, deployment

- [ ] `/users` list + profile page  
- [ ] formatted address/phone view  
- [ ] ErrorBoundary + retry button  
- [ ] ThemeProvider + global dark/light toggle  
- [ ] deploy to Vercel 🚀  

🧠 *Concepts:* Accessibility basics (`aria-*`), error boundaries, deployment

---

## ✨ Optional Enhancements

- [ ] Wishlist (favorites)  
- [ ] Pagination / Infinite scroll  
- [ ] URL search params sync (`useSearchParams`)  
- [ ] Keyboard shortcuts (`/`, `Esc`, `Ctrl+K`)  
- [ ] Skeletons & Suspense loading  
- [ ] Command palette / filter modal

---

## 🧠 Study Log

| Date | Topic | Summary |
|------|--------|---------|
| 2025-10-19 | `useToggle` | Created custom hook for boolean state; tested in Product page |
| 2025-10-20 | `useEffect cleanup` | Learned to abort axios requests safely |
| … | … | … |

---

## 🧩 Stack Setup

