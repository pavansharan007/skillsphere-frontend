import { SunIcon, MoonIcon } from "@heroicons/react/24/outline";
import { useContext } from "react";
import { ThemeContext } from "../contexts/theme.jsx";

const ThemeToggle = () => {
  const { toggleTheme, themeMode } = useContext(ThemeContext);

  return (
    <button onClick={toggleTheme} className="p-2 border border-black dark:border-white rounded-full">
      {themeMode === "light" ? (
        <MoonIcon className="h-5 w-5 text-gray-800 " />
      ) : (
        <SunIcon className="h-5 w-5 text-yellow-400" />
      )}
    </button>
  );
};

export default ThemeToggle;
