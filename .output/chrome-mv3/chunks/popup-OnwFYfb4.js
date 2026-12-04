import{i as e,o as t}from"./defaults-DAXWWc3K.js";var n=document.querySelector(`#app`),r=await t.storage.local.get([`browserMemory.settings`,e]),i=r[`browserMemory.settings`]??{enabled:!0},a=r[`browserMemory.theme`]===`light`?`light`:`dark`;document.documentElement.dataset.theme=a;var o=await t.runtime.sendMessage({type:`GET_STATS`});n.innerHTML=`
  <header><img class="mark" src="/browser-memory.svg" alt=""><div class="brand-copy"><h1>Browser Memory</h1><p>Private browsing archive</p></div><button id="theme" class="theme-button" aria-label="Switch color theme">${a===`dark`?`☼`:`◐`}</button></header>
  <section class="status"><span class="dot ${i.enabled?`on`:`off`}"></span><div><strong>${i.enabled?`Recording enabled`:`Recording paused`}</strong><small>Stored locally in this browser</small></div><button id="toggle">${i.enabled?`Pause`:`Resume`}</button></section>
  <section class="stats">
    <div><strong>${o.events.toLocaleString()}</strong><small>Events</small></div>
    <div><strong>${o.visits.toLocaleString()}</strong><small>Visits</small></div>
    <div><strong>${o.pages.toLocaleString()}</strong><small>Pages</small></div>
    <div><strong>${o.downloads.toLocaleString()}</strong><small>Downloads</small></div>
    <div><strong>${o.bookmarks.toLocaleString()}</strong><small>Bookmarks</small></div>
  </section>
  <nav><button id="dashboard">Open dashboard</button><button id="sidepanel">Open side panel</button></nav>
  <p class="footnote">Page content and activity are stored on this device. Use exclusions in the dashboard for sites you do not want recorded.</p>
`,document.querySelector(`#toggle`)?.addEventListener(`click`,async()=>{let e=(await t.storage.local.get(`browserMemory.settings`))[`browserMemory.settings`]??{};await t.storage.local.set({"browserMemory.settings":{...e,enabled:!i.enabled}}),location.reload()}),document.querySelector(`#theme`)?.addEventListener(`click`,async()=>{await t.storage.local.set({[e]:a===`dark`?`light`:`dark`}),location.reload()}),document.querySelector(`#dashboard`)?.addEventListener(`click`,()=>{t.tabs.create({url:t.runtime.getURL(`/dashboard.html`)})}),document.querySelector(`#sidepanel`)?.addEventListener(`click`,async()=>{let e=await t.windows.getCurrent();e.id!==void 0&&await t.sidePanel.open({windowId:e.id})});