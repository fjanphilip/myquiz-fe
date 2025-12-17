import { type RouteConfig } from "@react-router/dev/routes";

export default [
  // LOGIN (TANPA LAYOUT)
  {
    path: "/login",
    file: "routes/Login.tsx",
  },

  // PROTECTED APP
  {
    path: "/",
    file: "routes/_protected.tsx",
    children: [
      { index: true, file: "routes/HomePage.tsx" },
      { path: "library", file: "routes/Library.tsx" },
      { path: "new-class", file: "routes/NewClass.tsx" },
      { path: "assign-activity", file: "routes/AssignActivity.tsx" },
      { path: "notifications", file: "routes/Notifications.tsx" },

      {
        path: "flashcards",
        file: "routes/flashcards/_layout.tsx",
        children: [
          { index: true, file: "routes/flashcards/index.tsx" },
          { path: "new", file: "routes/flashcards/new.tsx" },
          { path: ":id", file: "routes/flashcards/$id.tsx" },
          { path: ":id/edit", file: "routes/flashcards/$id.edit.tsx" },
        ],
      },
    ],
  },
] satisfies RouteConfig;
