// Authored illustrations. Stage controls describe a workflow, not a live run.
const askPlates = (() => {
  const sheet = (x, y, color) => `<g transform="translate(${x} ${y})"><path d="m0 0 39-19 43 20-39 20Z" fill="${color}"/><path d="m0 0 43 21v7L0 7Z" fill="#6c9277"/><path d="m43 21 39-20v7L43 28Z" fill="#335d52"/><path d="m18 0 19-9m-10 14 20-10" fill="none"/></g>`;

  const fleet = `
    <g fill="none" stroke="#617f5e" stroke-width="2">
      <path class="ink-route" d="M64 88 138 125 266 61"/>
      <path class="ink-route" d="M202 93 296 140"/>
      <path class="ink-route" d="M138 125 194 153"/>
    </g>
    <g stroke="#254a40" stroke-linejoin="round" stroke-width="1.8">
      <g class="plate-part" data-part="0">${sheet(23,75,"#f6d797")}${sheet(23,68,"#fff0c9")}</g>
      <g class="plate-part" data-part="1">${sheet(225,64,"#c6d999")}${sheet(225,57,"#e8efb7")}${sheet(255,141,"#d7e6a8")}</g>
      <g class="plate-part" data-part="2">${sheet(152,152,"#e9a285")}</g>
    </g>`;
  const pager = `<g stroke="#413b30" stroke-linejoin="round" stroke-width="2.5">
    <g class="pager-body" transform="rotate(-9 180 106)">
      <rect x="78" y="53" width="198" height="110" rx="19" fill="#684e3c"/>
      <rect x="73" y="46" width="198" height="110" rx="19" fill="#343f34"/>
      <rect x="89" y="60" width="134" height="70" rx="9" fill="#b4bd80"/>
      <path class="ink-route" d="M100 97h20l9-12 9 23 14-34 12 25h45" fill="none" stroke="#344c35" stroke-width="4"/>
      <circle cx="246" cy="83" r="9" fill="#eda273"/><path d="M238 110h17m-17 6h17m-17 6h17" stroke="#b3ab88"/>
      <path d="M93 141h56" stroke="#889581" stroke-width="3"/>
    </g><g class="pager-ring" fill="none"><path d="m66 58-11-5m17-3-6-13m211 89 11 4m-13 4 7 10"/></g></g>`;
  const clock = `<g transform="rotate(8 180 110)" stroke="#393e48" stroke-width="2.8">
    <path d="M168 54V35h24v19m-30-20h36v-8h-36Z" fill="#c9bddd"/>
    <path d="m222 61 10-12 8 7-11 12" fill="#d3ae82"/>
    <circle cx="182" cy="114" r="64" fill="#877c9c"/><circle cx="176" cy="109" r="63" fill="#f3e9d5"/>
    <circle cx="176" cy="109" r="50" fill="#e7ded4" stroke-width="1"/>
    <g stroke-width="2">${Array.from({length:12},(_,i)=>`<path transform="rotate(${i*30} 176 109)" d="M176 60v7"/>`).join("")}</g>
    <path class="clock-hand" d="M176 109 214 91" stroke="#a84634" stroke-width="5" stroke-linecap="round"/>
    <circle cx="176" cy="109" r="5" fill="#453d49"/></g>`;
  return {
    fleet: {title:"One ticket, many services", art:fleet, stages:["Ticket","Agents","Engineer"], notes:[
      "An engineer describes the shared change once.",
      "Agents prepare changes across the affected repositories in parallel.",
      "The engineer picks up the services that need a different fix."
    ]},
    pager: {title:"When leadership takes the pager", art:pager, caption:"When the rotation gets unsustainable, engineering leaders join it."},
    clock: {title:"The first dev deployment", art:clock, caption:"11 minutes · median from opening a merge request to its first dev deployment."}
  };
})();
