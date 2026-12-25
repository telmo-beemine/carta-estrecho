(() => {
  'use strict';

  // Preview tabs support click, arrows, Home and End.
  function bindTabs(selector, onSelect) {
    const group = document.querySelector(selector);
    if (!group) return;
    const tabs = [...group.querySelectorAll('[role="tab"]')];
    function select(tab) {
      tabs.forEach(button => {
        const selected = button === tab;
        button.setAttribute('aria-selected', String(selected));
        button.tabIndex = selected ? 0 : -1;
      });
      onSelect(tab);
    }
    group.addEventListener('click', event => {
      const tab = event.target.closest('[role="tab"]');
      if (tabs.includes(tab)) select(tab);
    });
    group.addEventListener('keydown', event => {
      const index = tabs.indexOf(event.target);
      if (index < 0 || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      const next = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : (index + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
      select(tabs[next]);
      tabs[next].focus();
    });
    return select;
  }

  bindTabs('.chart-preview-tabs', tab => {
    const activePanel = tab.getAttribute('aria-controls');
    document.querySelectorAll('.chart-panel').forEach(panel => {
      panel.hidden = panel.id !== activePanel;
    });
  });

})();
