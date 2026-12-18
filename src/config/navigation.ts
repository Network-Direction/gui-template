/**
 * @fileoverview Variables used with navigation and routing.
 *
 * @exports navItems - The navigation items to load in the sidebar.
 */

// Icons from Font Awesome 6 (react-icons/fa6)
import type { IconType } from "react-icons";
import {
  FaCircleInfo,
  FaFlask,
  FaGear,
  FaHouse,
  FaRightToBracket,
} from "react-icons/fa6";

// The type structure for a navigation item
interface NavItem {
  /** A label (name) for the navigation item */
  label: string;
  /** The URL path to link to */
  path: string;
  /** The fa6 icon type, used with displaying icons */
  icon: IconType;
}

// The navigation items to load
export const navItems: NavItem[] = [
  { label: "Home", path: "/", icon: FaHouse },
  { label: "About", path: "/about", icon: FaCircleInfo },
  { label: "Settings", path: "/settings", icon: FaGear },
  { label: "Components", path: "/components", icon: FaFlask },
  { label: "Login", path: "/login", icon: FaRightToBracket },
];
