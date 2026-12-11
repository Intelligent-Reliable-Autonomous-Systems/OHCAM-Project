document.addEventListener('DOMContentLoaded', () => {
  const button = document.getElementById('copy-bibtex');
  const text = document.getElementById('bibtex-text');
  if (!button || !text) return;

  button.addEventListener('click', async () => {
    const label = button.querySelector('span:last-child');
    try {
      await navigator.clipboard.writeText(text.textContent);
      label.textContent = 'Copied';
    } catch (err) {
      label.textContent = 'Copy failed';
    }
    setTimeout(() => { label.textContent = 'Copy'; }, 1500);
  });
});
