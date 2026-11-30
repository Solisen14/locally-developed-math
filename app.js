(() => {
  'use strict';
  const {courses,groups,topics}=window.HUB;
  const main=document.getElementById('main');
  document.querySelector('.skip-link').addEventListener('click',event=>{
    event.preventDefault();
    main.focus();
    main.scrollIntoView({block:'start'});
  });
  const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const crumbs=(items)=>`<nav class="breadcrumbs" aria-label="Breadcrumb"><a href="#">Home</a>${items.map(item=>`<span aria-hidden="true">/</span>${item.href?`<a href="${item.href}">${escape(item.text)}</a>`:`<span aria-current="page">${escape(item.text)}</span>`}`).join('')}</nav>`;
  const switches=code=>`<nav class="course-switch" aria-label="Course"><a href="#course/MAT1L" ${code==='MAT1L'?'aria-current="page"':''}>MAT1L</a><a href="#course/MAT2L" ${code==='MAT2L'?'aria-current="page"':''}>MAT2L</a></nav>`;
  function home(){
    main.innerHTML=`<section class="hero"><p class="eyebrow">Locally developed mathematics</p><h1>Strong foundations.<br>Meaningful connections.</h1><p class="lead">Explore MAT1L and MAT2L through connected topics, practical situations, and foundations from Grades 7 and 8.</p></section><div class="course-grid">${Object.entries(courses).map(([code,c])=>`<a class="course-card" href="#course/${code}"><div class="card-top"><span class="course-code">${code}</span><span class="grade-label">Grade ${c.grade}</span></div><div class="card-body"><h2>${c.title}</h2><p>${c.description}</p><div class="card-topics">Numeracy · Proportional reasoning · Financial literacy · Measurement</div><span class="card-action">Explore ${code}</span></div></a>`).join('')}</div><aside class="principle"><h2>Start with what students understand.</h2><p>Each topic connects earlier foundations with new applications. Use the progression to choose an entry point, revisit an idea, or extend the learning.</p></aside>`;
    document.title='Mathematics Learning Hub | HDSB';
  }
  function rows(code,query=''){
    const q=query.toLocaleLowerCase().trim();
    const matches=topics.filter(t=>`${t.name} ${t.sub} ${groups.find(g=>g.id===t.group).name}`.toLocaleLowerCase().includes(q));
    document.getElementById('result-count').textContent=`${matches.length} topic${matches.length===1?'':'s'}`;
    document.getElementById('table-rows').innerHTML=groups.map(g=>{
      const list=matches.filter(t=>t.group===g.id);
      return list.length?`<tr><th scope="row">${g.name}<small>${g.note}</small></th><td><div class="topic-links">${list.map(t=>`<a class="topic-link" href="#topic/${code}/${t.id}">${t.name}<small>${t.sub}</small></a>`).join('')}</div></td></tr>`:'';
    }).join('');
    document.getElementById('empty').hidden=matches.length>0;
  }
  function course(code){
    const c=courses[code];
    main.innerHTML=`${crumbs([{text:code}])}<section class="course-hero"><p class="eyebrow">Grade ${c.grade} · Locally developed</p><h1>Explore ${code}</h1><p class="lead">${c.description}</p>${switches(code)}</section><section aria-labelledby="topics-title"><div class="toolbar"><div><h2 id="topics-title">Choose a topic to explore</h2><p>Open a topic for its progression and a sample classroom entry point.</p></div><div class="search-wrap"><label for="topic-search">Find a topic</label><input type="search" id="topic-search" placeholder="Try fractions, budgets, or area" autocomplete="off"></div></div><p class="topic-count" id="result-count" role="status" aria-live="polite"></p><div class="topic-table"><table><thead><tr><th scope="col">Umbrella topic</th><th scope="col">Specific topics to explore</th></tr></thead><tbody id="table-rows"></tbody></table><p class="empty" id="empty" hidden>No topics match. Try a different word.</p></div><p class="small-note">Numeracy is a supporting organizer across the course. Financial literacy connects to money sense. These are navigation categories, not additional curriculum strands.</p><aside class="teacher-note"><p><strong>For planning:</strong> Topic sequences and activities are drafts. Exact MAT1L/MAT2L expectation mapping requires the approved HDSB course documents. <a href="#sources">View curriculum and planning notes</a>.</p></aside></section>`;
    rows(code);
    document.getElementById('topic-search').addEventListener('input',e=>rows(code,e.target.value));
    document.title=`Explore ${code} | HDSB Mathematics`;
  }
  function topic(code,id){
    const t=topics.find(t=>t.id===id),g=groups.find(g=>g.id===t.group),n=code==='MAT1L'?0:1;
    const labels=['Grade 7','Grade 8','MAT1L · Grade 9','MAT2L · Grade 10'];
    main.innerHTML=`${crumbs([{text:code,href:`#course/${code}`},{text:t.name}])}<section class="course-hero"><p class="eyebrow">${code} · ${g.name}</p><h1>${t.name}</h1><p class="lead">${t.sub}. Connect foundations to practical applications, with room to revisit and extend.</p></section><section aria-labelledby="progression-title"><div class="section-heading"><h2 id="progression-title">See how the learning connects</h2><p>A suggested teaching progression. Revisit foundations wherever needed.</p></div><div class="progression">${t.stages.map((s,i)=>`<article class="stage ${i===n+2?'active':''}"><p class="stage-label">${i<2?'Foundation connection':'Proposed course learning'}</p><h3>${labels[i]}</h3><p>${s}</p>${i===n+2?'<span class="stage-tag">Selected course</span>':''}</article>`).join('')}</div></section><div class="learning-layout"><section class="learning-card" aria-labelledby="entry-title"><p class="entry-label">Sample classroom entry point · ${code}</p><h2 id="entry-title">Notice, reason, explain.</h2><p class="prompt">${t.prompt[n]}</p><div class="support"><h3>Build understanding</h3><p>${t.support}</p></div><details class="reveal"><summary>Show a possible solution</summary><p>${t.solution[n]}</p></details></section><aside class="learning-card"><h2>What to listen and look for</h2><ul>${t.look.map(x=>`<li>${x}</li>`).join('')}</ul><div class="support"><h3>Make the thinking visible</h3><p>Invite a drawing, model, explanation, or calculation. Compare strategies and ask: “How could we check?”</p></div></aside></div><aside class="teacher-note"><p><strong>Teacher planning draft:</strong> Grade 7–8 cards identify broad foundation connections, not a complete list of expectations. MAT1L/MAT2L cards are proposed teaching choices awaiting local expectation mapping. Support may begin earlier than Grade 7 when needed. <a href="#sources">View sources</a>.</p></aside><div class="topic-next"><a href="#course/${code}">All ${code} topics</a><a href="#topic/${n===0?'MAT2L':'MAT1L'}/${id}">Explore this topic in ${n===0?'MAT2L':'MAT1L'}</a><button class="print-button" id="print">Print topic</button></div>`;
    document.getElementById('print').addEventListener('click',()=>window.print());
    document.title=`${t.name} · ${code} | HDSB Mathematics`;
  }
  function sources(){
    main.innerHTML=`${crumbs([{text:'Curriculum & planning notes'}])}<section class="course-hero"><p class="eyebrow">Teacher planning</p><h1>Curriculum &amp; planning notes</h1><p class="lead">A first draft of a connected MAT1L/MAT2L learning hub, prepared for review.</p></section><section class="source-box"><h2>How to read the progression</h2><p>The Grade 7 and 8 cards point to broad connections in Ontario’s 2020 elementary mathematics curriculum. They are selective foundation links, and do not represent complete grade coverage or a requirement to reteach an entire grade.</p><p>The MAT1L and MAT2L cards propose ways to build and extend those ideas. They are teaching suggestions, not quotations or verified expectation-by-expectation alignments. Some earlier learning intentionally reappears in practical contexts.</p><p>Students may need foundations earlier than Grade 7, or may be ready for extension. Use classroom evidence and student explanations to choose an entry point.</p></section><section class="source-box"><h2>Reference documents</h2><ul><li><a href="https://www.dcp.edu.gov.on.ca/en/curriculum/elementary-mathematics">Ontario Curriculum and Resources: Elementary Mathematics (2020)</a><br>Official source for Grade 7 and Grade 8 expectations. Relevant connections include Number, Spatial Sense, and Financial Literacy.</li><li><a href="https://www.wcdsb.ca/wp-content/uploads/sites/36/2021/02/MAT1L.pdf">Waterloo Catholic District School Board: MAT1L course information (2021)</a><br>A board-published course overview confirming money sense, measurement, and proportional reasoning. This is a reference overview, not HDSB’s approved course document.</li><li><a href="https://ghs.tldsb.on.ca/wp-content/uploads/sites/47/2025/02/GHS-Course-Descriptions-2025.pdf">Trillium Lakelands District School Board: GHS course descriptions (2025)</a><br>A board-published MAT2L overview describing extension through money sense, measurement, and proportional reasoning.</li></ul></section><section class="source-box"><h2>What still needs curriculum review</h2><p>The original EDU GAINS link to the 2005 LDCC mathematics document was unavailable during preparation. Before treating this as a completed curriculum resource, map every topic against the HDSB-approved MAT1L and MAT2L expectations, record expectation identifiers and source pages, and check for missing learning.</p><p>Numeracy is a supporting umbrella for navigation. Financial literacy is used as a familiar label connecting to money sense. Neither changes the approved course strands. The twelve topic pages are a starting structure, not a claim of complete course coverage.</p></section><section class="source-box"><h2>About the sample activities</h2><p>The sample prompts, supports, and solutions are original planning examples. All money and measurement scenarios use stated assumptions. Fictional earning rates and deductions are not legal or payroll guidance. Financial tasks use invented circumstances so students can participate without sharing personal information.</p><p>This is an HDSB-branded planning prototype, not a published board curriculum resource. The logo is sourced from the <a href="https://www.hdsb.ca/">HDSB website</a>.</p></section><a class="inline-link" href="#">Return to the hub</a>`;
    document.title='Curriculum & Planning Notes | HDSB Mathematics';
  }
  function render(){
    const parts=location.hash.slice(1).split('/');
    if(!parts[0])home();
    else if(parts[0]==='sources')sources();
    else if(parts[0]==='course'&&courses[parts[1]])course(parts[1]);
    else if(parts[0]==='topic'&&courses[parts[1]]&&topics.some(t=>t.id===parts[2]))topic(parts[1],parts[2]);
    else {main.innerHTML=`<section class="hero"><h1>Page not found</h1><p>Choose a course or topic from the hub.</p><a href="#">Return to the hub</a></section>`;document.title='Page not found | HDSB Mathematics';}
    window.scrollTo(0,0);
    main.focus({preventScroll:true});
  }
  window.addEventListener('hashchange',render);
  render();
})();
