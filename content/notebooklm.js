(() => {
  const sendButtonSelectors = [
    'button[aria-label*="Send"]',
    'button[title*="Send"]',
    'button[data-testid*="send"]'
  ];

  window.__ctrlEnterSwap.install({ sendButtonSelectors, allowMeta: true });
})();
