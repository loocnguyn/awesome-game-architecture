for (const button of document.querySelectorAll("[data-copy]")) {
  const label = button.textContent;
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      button.textContent = "Copied";
    } catch {
      // The browser refused: select the prompt, so Ctrl+C is all that is left to do.
      getSelection().selectAllChildren(button.previousElementSibling);
      button.textContent = "Selected, now press Ctrl+C";
    }
    setTimeout(() => (button.textContent = label), 2500);
  });
}
