(() => {
  const sendButtonSelectors = [
    'button[aria-label="Send"]',
    'button[aria-label="Send message"]',
    'button[aria-label*="Send"]',
    'button[data-testid*="send"]'
  ];

  window.__ctrlEnterSwap.install({ sendButtonSelectors, allowMeta: true });
})();
