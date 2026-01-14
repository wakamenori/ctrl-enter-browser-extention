(() => {
  const sendButtonSelectors = [
    'button[aria-label="Send message"]',
    'button[aria-label="Send"]',
    'button[aria-label*="Send"]',
    'button[title*="Send"]'
  ];

  window.__ctrlEnterSwap.install({
    sendButtonSelectors,
    allowMeta: true,
    newlineMode: "paragraph"
  });
})();
