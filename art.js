const paths = {
  calendar:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2M7 3v4m10-4v4M3 10h18M8 15h2m4 0h2',
  arrow:'M20 12H4m7-7-7 7 7 7',
  back:'M4 12h16m-7-7 7 7-7 7',
  pin:'M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  phone:'M4 3h4l2 5-3 2q2 5 7 7l2-3 5 2v4q0 2-4 1Q5 19 3 7q-1-4 1-4Z',
  bell:'M4 17h16l-2-4V9a6 6 0 0 0-12 0v4zM10 20q2 3 4 0M12 2v1',
  refresh:'M20 10a8 8 0 1 0-2 8M20 4v6h-6',
  cross:'M9 3h6v6h6v6h-6v6H9v-6H3V9h6Z',
  doctor:'M5 3H3v5a5 5 0 0 0 10 0V3h-2M8 13v2a5 5 0 0 0 10 0v-3M21 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2'
};
function icon(name) {
  return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`;
}

// Small architectural illustrations drawn entirely with local SVG shapes.
function building(id) {
  const [ink,mid,light,sky] = [
    ['#176964','#49af9e','#b3e3d8','#e3f6f1'],
    ['#305988','#699bd0','#c1dcf6','#e9f2fe'],
    ['#654986','#a38acb','#dfd1ee','#f3effb'],
    ['#96512e','#e59660','#f9d1ad','#fff2e4']
  ][id];
  const rect = (x,y,w,h,c,r=1) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
  function block(x,y,w,cols,rows,front) {
    let shape = rect(x+7,y+4,w,120-y,mid)+rect(x,y,w,124-y,front?'white':light)
      +rect(x-2,y-3,w+4,5,ink)+rect(x,y+2,w,4,mid);
    const step = (w-10)/cols;
    for(let i=0;i<cols;i++) for(let j=0;j<rows;j++){
      const left=x+7+i*step, top=y+12+j*18;
      if(top+11 > 121) break;
      shape+=rect(left,top,step-4,11,ink)+rect(left,top+3,step-4,8,mid);
    }
    return shape;
  }
  function tree(x,y,w) {
    return `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${118-y}" fill="${mid}"/>
      <path d="M${x} 125V${y-4}m0 14 6-7m-6 12-6-6" fill="none" stroke="${ink}" stroke-width="2"/>`;
  }
  const mainX=[71,49,89,66][id], h=[32,51,28,44][id];
  return `<svg class="art" viewBox="0 0 200 150" aria-hidden="true">
    <circle cx="100" cy="79" r="70" fill="${sky}"/>
    <circle cx="${id%2?145:55}" cy="40" r="14" fill="${light}"/>
    <path d="M24 64h34q-3-7-10-6-7-15-16 0-7 0-8 6M130 46h38q-4-7-11-6-9-17-18 0-7-1-9 6" fill="white"/>
    <path d="M114 20q4-3 8 1 3-5 8-4M135 26q3-2 6 1 2-4 6-3" stroke="${ink}" fill="none" stroke-linecap="round"/>
    <ellipse cx="100" cy="126" rx="90" ry="6" fill="${light}"/>
    ${block(37,[67,76,53,71][id],61,id===2?2:3,3,false)}
    ${block(102,[58,36,72,61][id],58,id===1?2:3,3,false)}
    ${block(mainX,h,52,2,0,true)}
    <path fill="${ink}" d="M${mainX+22} ${h+13}h8v8h8v8h-8v8h-8v-8h-8v-8h8z"/>
    ${rect(mainX+6,h+44,40,8,mid)}
    ${rect(mainX+10,99,32,25,ink)}${rect(mainX+13,102,12,22,light)}${rect(mainX+27,102,12,22,light)}
    ${rect(mainX+2,94,48,6,mid)}${rect(mainX+5,122,42,4,ink)}
    ${tree(29,95,11)}${tree(171,93,12)}${tree(156,108,9)}
    ${rect(14,124,172,2,ink)}
  </svg>`;
}
