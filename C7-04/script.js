
function wrapCharacters(text) {
  let result = "";
  for (let char of text) {
    result += `<span>${char}</span>`;
  }
  return result;
}

// すべての .target を取得
const targets = document.querySelectorAll(".target");

// 文字を <span> でラップして再設定
targets.forEach((target) => {
  target.innerHTML = wrapCharacters(target.textContent);
});

// IntersectionObserverを使って全ての .target が見えた時にアニメーション
const observer = new IntersectionObserver((entries, obs) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const t = entry.target;
      const chars = t.querySelectorAll("span");

      // 文字ごとにランダムなタイミングでクラスを付与
      chars.forEach((char) => {
        const delay = Math.floor(Math.random() * 1000);
        setTimeout(() => {
          char.classList.add("is-animated");
        }, delay);
      });

      // 1回だけアニメーション
      obs.unobserve(t);
    }
  });
});

// それぞれの要素を監視開始
targets.forEach((target) => {
  observer.observe(target);
});