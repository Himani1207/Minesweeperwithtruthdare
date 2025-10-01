import React from "react";

export default function Cell({ cell, onClick }) {
  return (
    <div
      className="cell"
      onClick={onClick}
      style={{
        width: 40,
        height: 40,
        border: "1px solid black",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: cell.revealed ? "#ddd" : "#aaa",
        cursor: "pointer",
      }}
    >
      {cell.revealed ? (cell.isMine ? "🚩" : cell.value) : ""}
    </div>
  );
}
