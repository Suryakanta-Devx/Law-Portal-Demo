// Basic interactivity: year fill, search-sim, simple results injection

document.addEventListener("DOMContentLoaded", ()=>{
  const y = new Date().getFullYear();
  for(let i=1;i<=7;i++){
    const el = document.getElementById("year"+(i===1? "": "-"+i));
    if(el) el.textContent = y;
  }
  // also generic year spans: fallback
  document.querySelectorAll('[id^="year"]').forEach(el=>el.textContent = y);

  // simple search behavior (demo)
  document.getElementById("search-btn")?.addEventListener("click", ()=>{
    const q = document.getElementById("global-search").value.trim();
    demoSearch(q);
  });

  document.getElementById("law-search-btn")?.addEventListener("click", ()=>{
    alert("This is a demo search. Replace with backend call / indexing for real results.");
  });

  document.getElementById("judgement-search-btn")?.addEventListener("click", ()=>{
    const q = document.getElementById("judgement-query").value.trim();
    const container = document.getElementById("judgement-results");
    if(!q){ alert("Type something to demo search results (e.g., 'contract')."); return; }
    // append a demo result
    const card = document.createElement("article");
    card.className = "result-card card";
    card.innerHTML = `<h3>Demo Judgment Matching: "${escapeHtml(q)}" (2022)</h3>
      <p class="meta">Court: High Court • Citation: Demo HC 2022/999</p>
      <p class="desc">Summary: Result added for demo. Replace with real search API / DB.</p>
      <a class="link" href="images/doc-placeholder.pdf" download>Download</a>`;
    container.prepend(card);
  });
});

function demoSearch(q){
  if(!q){ alert("Type a query to demo search (e.g., 'tax')."); return; }
  // For demo: navigate to judgements page with query as hash (UI hint)
  location.href = "judgements.html#q="+encodeURIComponent(q);
}

// tiny helper
function escapeHtml(s){ return s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;'); }
