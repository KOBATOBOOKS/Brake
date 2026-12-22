// app.mjs が作成した履歴ページとボタンを使い、画面遷移とフォーカス復元を維持する。
const historyButton = document.querySelector('#app-menu [data-page="history"]');
const historyList = document.querySelector('#info-history .change-log');
const update = document.getElementById('display-update').content.cloneNode(true);
const summary = document.createElement('strong');
summary.textContent = update.querySelector('h3').textContent;
historyList.prepend(update);
historyButton.prepend(summary);
historyButton.parentElement.prepend(historyButton);
