import React from "react";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { toggleTheme } from "../redux/themeSlice";

const ThemeSwitcher: React.FC = () => {
  const mode = useAppSelector((state) => state.theme.mode);
  const dispatch = useAppDispatch();

  return (
    <div
      style={{
        height: "50vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: mode === "light" ? "#fff" : "#333",
        color: mode === "light" ? "#000" : "#fff",
        transition: "all 0.3s ease",
      }}
    >
      <h2>Chế độ hiện tại: {mode === "light" ? " Sáng" : " Tối"}</h2>
      <button
        onClick={() => dispatch(toggleTheme())}
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          cursor: "pointer",
          border: "none",
          borderRadius: "8px",
          backgroundColor: mode === "light" ? "#000" : "#fff",
          color: mode === "light" ? "#fff" : "#000",
        }}
      >
        Đổi chế độ
      </button>
    </div>
  );
};

export default ThemeSwitcher;
