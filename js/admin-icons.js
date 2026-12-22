// Static interface artwork. Icon names never come from account records.
const paths = {
  grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  users:'M15 21v-2c0-3-2-5-5-5H7c-3 0-5 2-5 5v2M12.5 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM16 3.5a4 4 0 0 1 0 7.2M18 14c2.5.5 4 2.5 4 5v2',
  chart:'M3 3v18h18M8 16v-5m5 5V5m5 11V8',
  pages:'M5 2.5h9l5 5v14H5zM14 3v5h5M9 12h6m-6 4h6',
  book:'M12 6C9 4 6 4 2 5v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1Zm0 0v14',
  screen:'M4 3.5h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2v-10q0-2 2-2ZM12 18v3m-5 0h10',
  phone:'M7 2h10q2 0 2 2v16q0 2-2 2H7q-2 0-2-2V4q0-2 2-2ZM11 18.5h2',
  palette:'M12 2a10 10 0 1 0 0 20c2 0 2.5-1.7 1.6-3.1-1.3-2-.5-3.9 2.2-3.9H18c6 0 5.5-13-6-13ZM6.6 11h.5M10 6.8h.5m4 .5h.5m2.6 3.2h.5',
  external:'M14 3h7v7m0-7L10 14M9 5H5q-2 0-2 2v12q0 2 2 2h12q2 0 2-2v-4',
  arrow:'M4 12h16m-6-6 6 6-6 6',
  shield:'M12 2q4 3 8 3.5V12q0 6-8 10-8-4-8-10V5.5Q8 5 12 2ZM8.5 12l2.4 2.5 4.8-5.2',
  help:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM9 9a3 3 0 1 1 4 2.8q-1 .3-1 2.2m0 3v.2',
  menu:'M3 5h18M3 12h18M3 19h18',close:'M5 5l14 14M5 19 19 5',
  logout:'M10 4H5q-2 0-2 2v12q0 2 2 2h5m6-13 5 5-5 5m5-5H9',
  student:'m2 9 10-5 10 5-10 5L2 9ZM6 11v6q6 5 12 0v-6m4-2v7',
  submissions:'M8 5H5v16h14V5h-3M8 3h8v4H8zM8.5 14l2.5 2.5 4.5-5',
  refresh:'M20 4v6h-6m6 0a8.5 8.5 0 0 0-16-1m0 11v-6h6m-6 0a8.5 8.5 0 0 0 16 1',
  calendar:'M3 5h18v16H3ZM3 10h18M8 3v4m8-4v4'
};
export const icon = name => `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name] || paths.arrow}"/></svg>`;
