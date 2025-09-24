import React from "react";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { toggleView } from "../redux/viewSlice";
const data = [1, 2, 3, 4];

const DataView: React.FC = () => {
  const mode = useAppSelector((state) => state.view.mode);
  const dispatch = useAppDispatch();

  return (
    <div className="p-6 text-center">
      <button
        onClick={() => dispatch(toggleView())}
        className="mb-6 px-4 py-2 border rounded shadow hover:bg-gray-100"
      >
        {mode === "list" ? "List mode" : "Grid mode"}
      </button>

      {mode === "list" ? (
        <ul className="space-y-3">
          {data.map((item) => (
            <li
              key={item}
              className="bg-red-500 text-white py-3 rounded shadow text-lg"
            >
              {item}
            </li>
          ))}
        </ul>
      ) : (
        <div className="grid grid-cols-4 gap-4 justify-center">
          {data.map((item) => (
            <div
              key={item}
              className="bg-red-500 text-white py-3 rounded shadow text-lg"
            >
              {item}
            </div>
          ))}
        </div>
      )}

      <p className="italic mt-4">
        {mode === "list"
          ? "Hình 1.1. Giao diện dạng danh sách"
          : "Hình 1.2. Giao diện dạng lưới"}
      </p>
    </div>
  );
};

export default DataView;
