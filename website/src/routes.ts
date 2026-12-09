import { createBrowserRouter } from "react-router";
import { LandingPage } from "./pages/LandingPage";
import { BlogPage } from "./pages/BlogPage";
import { BlogPost } from "./pages/BlogPost";
import { ContactPage } from "./pages/ContactPage";
import AppWrapper from "./AppWrapper";

export const router = ((routes: any, opts: any = {}) => createBrowserRouter(routes, { basename: import.meta.env.BASE_URL, ...opts }))([
  {
    path: "/",
    Component: LandingPage,
  },
  {
    path: "/blog",
    Component: BlogPage,
  },
  {
    path: "/blog/:slug",
    Component: BlogPost,
  },
  {
    path: "/contact",
    Component: ContactPage,
  },
  {
    path: "/app",
    Component: AppWrapper,
  },
]);
