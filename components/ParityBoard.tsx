const CELLS = 25;
const PLANE = 23;
const RUNWAY = 0;

const labels: Record<number, string> = {
  [PLANE]: 'plane',
  [RUNWAY]: 'runway',
};

function cellClass(cell: number) {
  if (cell === PLANE) return 'board__plane';
  if (cell === RUNWAY) return 'board__runway';
  return cell % 2 === PLANE % 2 ? 'board__reachable' : undefined;
}

export default function ParityBoard() {
  return (
    <figure className="board">
      <div
        className="board__grid"
        role="img"
        aria-label="A 5 by 5 grid numbered 0 to 24. The plane is on 23 and the runway is on 0."
      >
        {Array.from({ length: CELLS }, (_, cell) => (
          <span key={cell} className={cellClass(cell)}>
            {labels[cell] ?? cell}
          </span>
        ))}
      </div>
      <figcaption>From 23, ten moves can only end on a blue cell. The runway is not one.</figcaption>
    </figure>
  );
}
