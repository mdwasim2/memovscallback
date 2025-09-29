import React from "react";

const DisplayName = React.memo(({ onShowName }) => {
  console.log("DisplayName component rendered");
  return (
    <button
      onClick={onShowName}
      className="px-6 py-3 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition"
    >
      Show Name
    </button>
  );
});

export default DisplayName;
