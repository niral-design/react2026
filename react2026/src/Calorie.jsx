import React from "react";
import { useState } from "react";

import { HugeiconsIcon } from "@hugeicons/react";
import { AddCircleIcon, RemoveCircleIcon } from "@hugeicons/core-free-icons";
import NumberFlow, { continuous } from "@number-flow/react";

export default function Calorie() {
  const [calorie, setCalorie] = useState(10);

  return (
    <div className="calorie-container">
      <div className="upperBox">
        <h2 className="calorie-value">
          <NumberFlow plugins={[continuous]} value={calorie} />
        </h2>
        <p className="calorie-unit">KCAL</p>
      </div>

      <div className="lowerBox">
        <div
          className="decrementButton"
          onClick={() => setCalorie(calorie - 10)}
        >
          <HugeiconsIcon icon={RemoveCircleIcon} size={24} />
        </div>
        <div
          className="increamentButton"
          onClick={() => setCalorie(calorie + 10)}
        >
          <HugeiconsIcon icon={AddCircleIcon} size={24} />
        </div>
      </div>
    </div>
  );
}
