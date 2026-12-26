// 글자 크기: 보통(small) / 크게(big). 화면이 그려지기 전에 적용하고, 고르면 바로 바뀌어요.
(() => {
  'use strict';
  const KEY = 'frame.size.v1';
  let size = 'big';
  try { if (localStorage.getItem(KEY) === 'small') size = 'small'; } catch {}
  const apply = () => document.documentElement.classList.toggle('small', size === 'small');
  apply();
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('input[name="size"]').forEach((el) => {
      el.checked = el.value === size;
      el.addEventListener('change', () => {
        size = el.value;
        try { localStorage.setItem(KEY, size); } catch {}
        apply();
      });
    });
  });
})();
