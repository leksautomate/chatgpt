function showTip(tip) {
  const node = document.getElementById('tip');
  node && (node.innerHTML = tip);
}

/* eslint-disable-next-line no-undef */
chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
  // 获取当前标签页的 URL
  const currentUrl = tabs[0].url || '';

  /* eslint-disable-next-line no-undef */
  chrome.i18n.getAcceptLanguages(function (languages) {
    const lang = (languages[0] || '').toLowerCase();
    const isZh = lang === 'zh' || lang.startsWith('zh-');
    const hosts = [
      'chatgpt.com',
      'sora.chatgpt.com'
    ];
    const match = hosts.findIndex(host => currentUrl.includes(host)) > -1;
    const host = 'chatgpt.com';
    const website = 'ChatGPT';

    if (match) {
      if (isZh) {
        showTip(
          `点击右侧浮窗图标 <img src="./images/float-icon.jpg" class="icon" /> 打开插件，如果没有浮窗，请尝试刷新页面。<a href="https://docs.autojourney.ai/contact" target="_blank" rel="noopener noreferrer">联系我们</a>。<br /><img src="./images/float-icon-image-cn.jpg" class="image" />`
        );
      } else {
        showTip(
          `Click the floating icon on the right side <img src="./images/float-icon.jpg" class="icon" /> to open the extension. If the floating icon is not visible, please try refreshing the page. <a href="https://docs.autojourney.ai/en-US/contact" target="_blank" rel="noopener noreferrer">Contact us</a>.<br /><img src="./images/float-icon-image-en.jpg" class="image" />`
        );
      }
    } else {
      if (isZh) {
        showTip(
          `插件仅支持在 <a href="https://${host}/" target="_blank" rel="noopener noreferrer">${website}</a> 网页版使用，请打开 <a href="https://${host}/" target="_blank" rel="noopener noreferrer">${website}</a> 网页版后再试。<a href="https://docs.autojourney.ai/contact" target="_blank" rel="noopener noreferrer">联系我们</a>。`
        );
      } else {
        showTip(
          `The extension is only available on the <a href="https://${host}/" target="_blank" rel="noopener noreferrer">${website}</a> website. Please open <a href="https://${host}/" target="_blank" rel="noopener noreferrer">${website}</a> and then try again. <a href="https://docs.autojourney.ai/en-US/contact" target="_blank" rel="noopener noreferrer">Contact us</a>.`
        );
      }
    }
  });
});
