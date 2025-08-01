chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "search-google",
    title: "Search with Google",
    contexts: ["selection"]
  });
});
chrome.contextMenus.onClicked.addListener((info) => {
  if (info.menuItemId === "search-google" && info.selectionText) {
    const query = encodeURIComponent(info.selectionText);
    chrome.tabs.create({ url: `https://www.google.com/search?q=${query}` });
  }
});
