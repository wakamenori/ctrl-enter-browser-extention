(() => {
  if (window.__ctrlEnterSwap) {
    return;
  }

  const isEditable = (el) => {
    if (!el) return false;
    if (el.isContentEditable) return true;
    if (el.tagName === "TEXTAREA") return true;
    if (el.tagName === "INPUT") {
      const type = (el.getAttribute("type") || "").toLowerCase();
      return ["", "text", "search", "email", "url"].includes(type);
    }
    return false;
  };

  const dispatchInput = (el) => {
    const inputEvent = new InputEvent("input", { bubbles: true, cancelable: false });
    el.dispatchEvent(inputEvent);
  };

  const insertNewline = (el, mode = "br") => {
    if (el.tagName === "TEXTAREA" || el.tagName === "INPUT") {
      const start = el.selectionStart ?? el.value.length;
      const end = el.selectionEnd ?? el.value.length;
      el.setRangeText("\n", start, end, "end");
      dispatchInput(el);
      return;
    }

    if (el.isContentEditable) {
      const selection = window.getSelection();
      if (!selection || selection.rangeCount === 0) return;
      const range = selection.getRangeAt(0);
      if (!el.contains(range.commonAncestorContainer)) return;
      if (mode === "paragraph") {
        document.execCommand("insertParagraph");
        dispatchInput(el);
        return;
      }
      if (mode === "linebreak") {
        document.execCommand("insertLineBreak");
        dispatchInput(el);
        return;
      }

      range.deleteContents();
      const br = document.createElement("br");
      range.insertNode(br);
      range.setStartAfter(br);
      range.collapse(true);
      selection.removeAllRanges();
      selection.addRange(range);
      dispatchInput(el);
    }
  };

  const findSendButton = (target, selectors) => {
    if (!selectors || selectors.length === 0) return null;
    const form = target.closest("form");
    if (form) {
      for (const selector of selectors) {
        const within = form.querySelector(selector);
        if (within) return within;
      }
    }
    for (const selector of selectors) {
      const found = document.querySelector(selector);
      if (found) return found;
    }
    return null;
  };

  const trySubmitForm = (target) => {
    const form = target.closest("form");
    if (!form) return false;
    if (typeof form.requestSubmit === "function") {
      form.requestSubmit();
      return true;
    }
    form.submit();
    return true;
  };

  const install = (options = {}) => {
    const sendSelectors = options.sendButtonSelectors || [];
    const allowMeta = options.allowMeta !== false;
    const newlineMode = options.newlineMode || "br";

    document.addEventListener(
      "keydown",
      (event) => {
        if (event.key !== "Enter") return;
        if (event.isComposing) return;

        const path = typeof event.composedPath === "function" ? event.composedPath() : [];
        const target = path.find((node) => node && node.nodeType === Node.ELEMENT_NODE && isEditable(node)) || event.target;
        if (!isEditable(target)) return;

        const ctrlLike = event.ctrlKey || (allowMeta && event.metaKey);
        if (ctrlLike) {
          if (trySubmitForm(target)) {
            event.preventDefault();
            event.stopPropagation();
            return;
          }
          const button = findSendButton(target, sendSelectors);
          if (button) {
            event.preventDefault();
            event.stopPropagation();
            button.click();
          }
          return;
        }

        event.preventDefault();
        event.stopPropagation();
        insertNewline(target, newlineMode);
      },
      true
    );
  };

  window.__ctrlEnterSwap = { install };
})();
