const textCell = document.querySelectorAll(".text");

let dir = "";

textCell.forEach((el) => {
  el.addEventListener("click", (e) => {
    const r = Number(e.target.dataset.row);
    const c = Number(e.target.dataset.col);

    dir = checkDirection(r, c);
  });

  el.addEventListener("input", (e) => {
    e.target.value = e.target.value.toUpperCase();

    const r = Number(e.target.dataset.row);
    const c = Number(e.target.dataset.col);

    if (e.target.value === "") {
      return;
    }

    move(r, c);
  });

  function move(row, col) {
    let query = "";

    query =
      dir === "row"
        ? `[data-row="${row}"][data-col="${col + 1}"]`
        : `[data-row="${row + 1}"][data-col="${col}"]`;

    const nextCell = document.querySelector(query);

    nextCell.focus();

    if (nextCell.value !== "") {
      nextCell.select();
    }
  }

  const arrowKeys = ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"];

  el.addEventListener("keydown", (e) => {
    const r = Number(e.target.dataset.row);
    const c = Number(e.target.dataset.col);

    // Problème : La fonction va forcer le départ en colonne
    // dir = checkDirection(r, c);

    if (e.key === "Backspace") {
      handleBackspace(r, c, e);
    }

    if (arrowKeys.includes(e.key)) {
      const nextCell = checkCoord(r, c, e.key);

      if (nextCell) {
        nextCell.focus();
      }
    }
  });
});

function checkClues(upCell, leftCell) {
  const rightClue = leftCell.classList.contains("arrow-right");
  const bottomClue = upCell.classList.contains("arrow-bottom");

  if (rightClue && bottomClue) return undefined;
  if (rightClue) return "row";
  if (bottomClue) return "column";
  return undefined;
}

function checkDirection(row, col) {
  const leftCell = checkCoord(row, col, "Left");
  const rightCell = checkCoord(row, col, "Right");
  const upCell = checkCoord(row, col, "Up");
  const bottomCell = checkCoord(row, col, "Down");

  const clueDirection = checkClues(upCell, leftCell);

  if (clueDirection) return clueDirection;

  if (leftCell.disabled && rightCell.disabled) return "column";
  if (upCell.disabled && bottomCell.disabled) return "row";

  return null;
}

function handleBackspace(r, c, e) {
  return new Promise((resolve) => {
    let prev = undefined;

    if (dir === "column") {
      prev = document.querySelector(`[data-row="${r - 1}"][data-col="${c}"]`);
    }

    if (dir === "row") {
      prev = document.querySelector(`[data-row="${r}"][data-col="${c - 1}"]`);
    }

    setTimeout(() => {
      if (prev) {
        prev.focus();
        resolve(prev);
      } else {
        resolve(null);
      }
    }, 5);
  });
}

function checkCoord(row, col, side) {
  let c = col;
  let r = row;

  if (side.endsWith("Left")) {
    c = col - 1;
  } else if (side.endsWith("Right")) {
    c = col + 1;
  }

  if (side.endsWith("Up")) {
    r = row - 1;
  } else if (side.endsWith("Down")) {
    r = row + 1;
  }

  return document.querySelector(`[data-row="${r}"][data-col="${c}"]`);
}
