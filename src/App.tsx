import { MotionConfig } from "framer-motion";
import { BrowserRouter } from "react-router-dom";
import { AppRoutes } from "./AppRoutes";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </MotionConfig>
  );
}
