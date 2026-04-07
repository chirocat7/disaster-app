window.addEventListener('DOMContentLoaded', () => {
  const btnStd = document.getElementById('btn-std');
  const btnLrg = document.getElementById('btn-lrg');
  const body = document.body;

  // 「大きく」ボタンを押したとき
  btnLrg.addEventListener('click', () => {
    body.classList.add('is-font-large');
    // ボタンの見た目（アクティブ状態）を切り替える
    btnLrg.classList.add('is-active');
    btnStd.classList.remove('is-active');
  });

  // 「標準」ボタンを押したとき
  btnStd.addEventListener('click', () => {
    body.classList.remove('is-font-large');
    // ボタンの見た目（アクティブ状態）を切り替える
    btnStd.classList.add('is-active');
    btnLrg.classList.remove('is-active');
  });
});