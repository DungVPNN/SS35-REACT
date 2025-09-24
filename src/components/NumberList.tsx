import React from "react";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { generateRandomNumbers } from "../redux/numberSlice";

const NumberList: React.FC = () => {
  const numbers = useAppSelector((state) => state.number.list);
  const dispatch = useAppDispatch();

  return (
    <div style={{ textAlign: "center", marginTop: "30px" }}>
      <h2>List number: [{numbers.join(", ")}]</h2>
      <button onClick={() => dispatch(generateRandomNumbers())}>
        Random number
      </button>
    </div>
  );
};

export default NumberList;
