import { useState } from "react";
import { Status } from "@/components/Status";

/*
 * SharijaVuba's station board with sample riders. In the real service each press
 * of Next locks the waiting rider it picks, and a second press skips that lock,
 * so two presses at the same moment always call two different riders.
 */
const samplePlates = [
  "RAC 214F", "RAD 087K", "RAB 530C", "RAE 762A", "RAC 908H",
  "RAD 341B", "RAB 119G", "RAE 455D", "RAC 673M", "RAD 820E",
];

const FIRST_PLACE = 12;
const FIRST_CALL_SECONDS = 8 * 3600 + 42 * 60 + 17;
const SECONDS_BETWEEN_CALLS = 94;

const riderAt = (index) => ({
  place: FIRST_PLACE + index,
  plate: samplePlates[index % samplePlates.length],
});

const clock = (round) => {
  const total = FIRST_CALL_SECONDS + round * SECONDS_BETWEEN_CALLS;
  return [Math.floor(total / 3600) % 24, Math.floor(total / 60) % 60, total % 60]
    .map((part) => String(part).padStart(2, "0"))
    .join(":");
};

export const StationBoard = () => {
  const [round, setRound] = useState(0);
  const called = [0, 1].map((offset) => riderAt(round * 2 + offset));
  const waiting = [2, 3, 4].map((offset) => riderAt(round * 2 + offset));

  return (
    <div className="board" role="group" aria-label="SharijaVuba station board, sample data">
      <div className="board__bar">
        <p>SharijaVuba, Kicukiro station</p>
        <Status>Sample data</Status>
      </div>

      <div className="board__calls" aria-live="polite">
        {called.map((rider, index) => (
          <div className="board__call" key={index}>
            <p>Attendant {index + 1}</p>
            <span className="plate" key={rider.place}>{rider.plate}</span>
            <Status tone="built">Called {clock(round)}</Status>
          </div>
        ))}
      </div>

      <ol className="board__queue" aria-label="Waiting riders">
        {waiting.map((rider) => (
          <li key={rider.place}>
            <span>{rider.place}</span>
            <span>{rider.plate}</span>
            <span>Waiting</span>
          </li>
        ))}
      </ol>

      <div className="board__foot">
        <p>Both attendants press Next at the same moment</p>
        <button type="button" className="board__next" onClick={() => setRound((value) => value + 1)}>
          Press both
        </button>
      </div>
    </div>
  );
};
