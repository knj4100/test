// Weblio拡張機能エラー対策
// グローバルエラーハンドラーを追加して拡張機能のエラーをキャッチ

(function() {
  'use strict';
  
  // コンソールエラーをフィルタリング
  const originalError = console.error;
  console.error = function(...args) {
    const message = args.join(' ');
    
    // Weblio拡張機能のエラーを無視
    if (message.includes('content.js') && 
        (message.includes('startContainer') || 
         message.includes('WeblioExtensions') ||
         message.includes('catchWord'))) {
      return; // エラーを表示しない
    }
    
    // その他のエラーは通常通り表示
    originalError.apply(console, args);
  };

  // グローバルエラーハンドラー
  window.addEventListener('error', function(event) {
    // Weblio拡張機能のエラーを無視
    if (event.filename && event.filename.includes('content.js')) {
      event.preventDefault();
      return false;
    }
  });

  // Promise rejection エラーもキャッチ
  window.addEventListener('unhandledrejection', function(event) {
    const message = event.reason ? event.reason.toString() : '';
    if (message.includes('content.js') || message.includes('Weblio')) {
      event.preventDefault();
      return false;
    }
  });

  // Selection API の安全なラッパー
  const originalGetSelection = window.getSelection;
  window.getSelection = function() {
    try {
      const selection = originalGetSelection.call(window);
      // startContainer が null の場合の対策
      if (selection && selection.rangeCount > 0) {
        const range = selection.getRangeAt(0);
        if (!range.startContainer) {
          return null;
        }
      }
      return selection;
    } catch (error) {
      console.warn('Selection API error prevented:', error);
      return null;
    }
  };

})();