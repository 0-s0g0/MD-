// 1. HTMLの要素を取得する
const inputField = document.getElementById('input');
const appButton = document.getElementById('app');
const resultDiv = document.getElementById('result');

// 2. 「追加する」ボタンがクリックされたときの動き
appButton.addEventListener('click', function() {
  const textValue = inputField.value.trim();

  // 未入力チェック
  if (textValue === "") {
    alert("テキストを入力してください！");
    return;
  }

  // 3. 新しい「押せるボタン」を生成
  const newButton = document.createElement('button');
  newButton.textContent = textValue;
  newButton.className = 'dynamic-button'; // CSSで用意したデザインを適用

  // 4. 新しいボタンが押されたときの動き
  newButton.addEventListener('click', function() {
    alert(`「${textValue}」がクリックされました！`);
  });

  // 5. 画面上の result の中に出現させる
  resultDiv.appendChild(newButton);

  // 6. 入力欄をリセット
  inputField.value = "";
});