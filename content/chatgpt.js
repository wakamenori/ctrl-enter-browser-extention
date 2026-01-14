(() => {
  const sendButtonSelectors = [
    'button[data-testid="send-button"]',
    'button[aria-label="Send message"]',
    'button[aria-label="Send"]'
  ];

  window.__ctrlEnterSwap.install({ sendButtonSelectors, allowMeta: true });
})();
