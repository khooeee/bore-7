const icon = (() => {
  const shapes = {
    journal: '<path d="M16 8Q10 4 3 6v19q7-2 13 2 6-4 13-2V6q-7-2-13 2v19M7 11l5 1m-5 4 5 1m8-5 5-1m-5 6 5-1"/>',
    sound: '<path d="M4 13h6l7-6v18l-7-6H4zM21 11q5 5 0 10m4-14q8 9 0 18"/>',
    mute: '<path d="M4 13h6l7-6v18l-7-6H4zM22 13l7 7m0-7-7 7"/>',
    close: '<path d="m8 8 16 16M8 24 24 8"/>',
    scope: '<path d="M7 29h21l-2-3H9zM12 25a9 9 0 0 1 1-16l2 3a6 6 0 0 0 1 12m1-4h11M18 3l7 4-6 10-7-4z" fill="#968175"/><path d="M19 2l7 4m-11 9-1 3 2 1 2-3" stroke="#ffe1a2"/><circle cx="12" cy="11" r="2.8" fill="#8dbfbe"/>',
    heat: '<path d="M10 18V6a4 4 0 0 1 8 0v12a6.4 6.4 0 1 1-8 0Z" fill="#4e5661"/><path d="M14 11v12" stroke="#ff823c" stroke-width="3"/><circle cx="14" cy="23" r="3.6" stroke="none" fill="#ff823c"/><path d="M22 7h5m-5 5h3m-3 5h5"/>',
    kiln: '<path d="M4 28V14a12 12 0 0 1 24 0v14Z" fill="#96542e"/><path d="M9 25V15a7 7 0 0 1 14 0v10Z" fill="#321e16"/><path d="M16 25q-6-2-3-7 3 3 3-5 7 8 0 12" fill="#ff9d32" stroke="#ffdc83"/><path d="M3 28h26M16 2v5M6 8l4 3m16-3-4 3"/>',
    arrow: '<path d="M4 16h23m-9-9 9 9-9 9"/>',
    radio: '<path d="M4 10h24v17H4zM7 10l18-7M8 15h6m-6 4h6m-6 4h6"/><circle cx="21" cy="19" r="4"/>'
  };
  return name => '<svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" '
    + 'stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + shapes[name] + '</svg>';
})();
