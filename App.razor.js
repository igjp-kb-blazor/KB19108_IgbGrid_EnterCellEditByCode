// IgbGrid の id 属性で <igc-grid> 要素を取得する。まだ描画されていなければ、現れるまで待つ。
const getIgcGrid = async (gridId) => {
  const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  for (let i = 0; i < 500; i++) {
    const grid = document.getElementById(gridId);
    if (grid !== null) return grid;
    await delay(10);
  }
  throw new Error(`Grid element was not found: id = "${gridId}"`);
};

// 指定したセルを編集モードにする。
export const editCell = async (gridId, rowIndex, field) => {
  const grid = await getIgcGrid(gridId);
  const cell = grid.getCellByColumn(rowIndex, field);

  // これが無いと、アクティブなセルが元の場所に残り、編集中のセルと食い違う。
  grid.navigation.setActiveNode({
    row: cell.row.index,
    column: cell.column.visibleIndex,
  });

  cell.editMode = true;
};
