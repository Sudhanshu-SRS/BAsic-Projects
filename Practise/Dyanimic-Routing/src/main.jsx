import { createRoot } from "react-dom/client";
import "./index.css";
import { ContextProvider } from "./context/Myshop.jsx";
import AppRoute from "./routes/AppRoute.jsx";


createRoot(document.getElementById("root")).render(
  <ContextProvider>
    <AppRoute />
  </ContextProvider>,
);
