import React from "react";
import { useTheme } from "../../../core/contexts/ThemeContext";
import { Button } from "../../../design/system/button";
import { Palette, Sun, Moon } from "lucide-react";

interface ThemeSwitcherProps {
  className?: string;
}

export const ThemeSwitcher: React.FC<ThemeSwitcherProps> = ({
  className = "",
}) => {
  const { theme, colorTheme, toggleTheme, setColorTheme, colors } = useTheme();

  const colorThemes = [
    { id: "default", name: "Green", color: "#70e000" },
    { id: "blue", name: "Blue", color: "#3b82f6" },
    { id: "original", name: "Original", color: "#1a759f" },
  ] as const;

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {/* Color Theme Switcher */}
      <div className="flex items-center gap-1">
        <Palette className="w-4 h-4" style={{ color: colors.text.secondary }} />
        <div className="flex gap-1">
          {colorThemes.map((themeOption) => (
            <Button
              key={themeOption.id}
              variant="outline"
              size="sm"
              onClick={() => setColorTheme(themeOption.id as any)}
              className={`w-8 h-8 p-0 rounded-full border-2 transition-all duration-200 ${
                colorTheme === themeOption.id
                  ? "ring-2 ring-offset-2"
                  : "hover:scale-110"
              }`}
              style={
                {
                  backgroundColor: themeOption.color,
                  borderColor:
                    colorTheme === themeOption.id
                      ? colors.accent.primary
                      : "transparent",
                  "--tw-ring-color": colors.accent.primary,
                  "--tw-ring-offset-color": colors.background.primary,
                } as React.CSSProperties
              }
              title={`Switch to ${themeOption.name} theme`}
            >
              <span className="sr-only">{themeOption.name}</span>
            </Button>
          ))}
        </div>
      </div>

      {/* Light/Dark Mode Toggle */}
      <Button
        variant="outline"
        size="sm"
        onClick={toggleTheme}
        className="w-8 h-8 p-0 rounded-full border-2 transition-all duration-200 hover:scale-110"
        style={{
          borderColor: colors.border.primary,
          backgroundColor: colors.background.secondary,
        }}
        title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
      >
        {theme === "light" ? (
          <Moon className="w-4 h-4" style={{ color: colors.text.primary }} />
        ) : (
          <Sun className="w-4 h-4" style={{ color: colors.text.primary }} />
        )}
        <span className="sr-only">
          Switch to {theme === "light" ? "dark" : "light"} mode
        </span>
      </Button>
    </div>
  );
};
