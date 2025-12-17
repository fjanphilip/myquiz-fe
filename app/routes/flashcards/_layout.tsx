import { Outlet, useNavigate } from "react-router-dom";
import { PlusIcon } from "@heroicons/react/24/outline";

export default function FlashcardsLayout() {
  const navigate = useNavigate();

  return <Outlet />;
}
