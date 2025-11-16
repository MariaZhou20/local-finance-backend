// changing excel column into number, such as A = 1, AA = 27
function getColumnIndex(column) {
  let index = 0;
  for (let i = 0; i < column.length; i += 1) {
    index = index * 26 + column.charCodeAt(i) - 64;
  }
  return index;
}

/**
 * Cell Address format: "A1", "A2"...
 * @param startAddress
 * @param endAddress
 */
export const getDistance = (startAddress: string, endAddress: string) => {
  const startCol = startAddress.match(/[A-Z]+/)[0];
  const endCol = endAddress.match(/[A-Z]+/)[0];

  const startRow = parseInt(startAddress.match(/\d+/)[0], 10);
  const endRow = parseInt(endAddress.match(/\d+/)[0], 10);

  const colDistance = Math.abs(getColumnIndex(startCol) - getColumnIndex(endCol));
  const rowDistance = Math.abs(startRow - endRow);

  return { colDistance, rowDistance };
};
