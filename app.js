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
    main.innerHTML=`<section class="hero"><h1 class="eyebrow">Locally developed mathematics</h1><p class="home-intro">Explore MAT1L and MAT2L through connected topics, practical situations, and foundations from Grades 7 and 8.</p></section><section class="scope-entry" aria-labelledby="scope-entry-title"><h2 id="scope-entry-title">Grades 7–10 scope and sequence</h2><p>Compare curriculum expectations across Grade 7, Grade 8, MAT1L and MAT2L by topic.</p><a class="scope-entry-link" href="#progression">View scope and sequence</a></section><div class="course-grid">${Object.entries(courses).map(([code,c])=>`<a class="course-card" href="#course/${code}"><div class="card-top"><h2 class="course-code">${code}</h2><span class="grade-label">Grade ${c.grade}</span></div><div class="card-body"><p>${escape(window[code+'_CURRICULUM'].description)}</p><div class="card-topics">Overall Expectations · Specific Expectations</div><span class="card-action">Explore ${code}</span></div></a>`).join('')}</div>`;
    document.title='Mathematics Curriculum Hub | HDSB';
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
    return window.renderCurriculum(main,crumbs,switches,code);
    const c=courses[code];
    main.innerHTML=`${crumbs([{text:code}])}<section class="course-hero"><p class="eyebrow">Grade ${c.grade} · Locally developed</p><h1>Explore ${code}</h1><p class="lead">${c.description}</p>${switches(code)}</section><section aria-labelledby="topics-title"><div class="toolbar"><div><h2 id="topics-title">Choose a topic to explore</h2><p>Open a topic for its progression and a sample classroom entry point.</p></div><div class="search-wrap"><label for="topic-search">Find a topic</label><input type="search" id="topic-search" placeholder="Try fractions, budgets, or area" autocomplete="off"></div></div><p class="topic-count" id="result-count" role="status" aria-live="polite"></p><div class="topic-table"><table><thead><tr><th scope="col">Umbrella topic</th><th scope="col">Specific topics to explore</th></tr></thead><tbody id="table-rows"></tbody></table><p class="empty" id="empty" hidden>No topics match. Try a different word.</p></div><p class="small-note">Numeracy is a supporting organizer across the course. Financial literacy connects to money sense. These are navigation categories, not additional curriculum strands.</p><aside class="teacher-note"><p><strong>For planning:</strong> Topic sequences and activities are drafts. Exact MAT1L/MAT2L expectation mapping requires the approved HDSB course documents. <a href="#sources">View curriculum and planning notes</a>.</p></aside></section>`;
    rows(code);
    document.getElementById('topic-search').addEventListener('input',e=>rows(code,e.target.value));
    document.title=`Explore ${code} | HDSB Mathematics`;
  }
  function topic(code,id){
    return window.renderCurriculum(main,crumbs,switches,code);
    const t=topics.find(t=>t.id===id),g=groups.find(g=>g.id===t.group),n=code==='MAT1L'?0:1;
    const labels=['Grade 7','Grade 8','MAT1L · Grade 9','MAT2L · Grade 10'];
    main.innerHTML=`${crumbs([{text:code,href:`#course/${code}`},{text:t.name}])}<section class="course-hero"><p class="eyebrow">${code} · ${g.name}</p><h1>${t.name}</h1><p class="lead">${t.sub}. Connect foundations to practical applications, with room to revisit and extend.</p></section><section aria-labelledby="progression-title"><div class="section-heading"><h2 id="progression-title">See how the learning connects</h2><p>A suggested teaching progression. Revisit foundations wherever needed.</p></div><div class="progression">${t.stages.map((s,i)=>`<article class="stage ${i===n+2?'active':''}"><p class="stage-label">${i<2?'Foundation connection':'Proposed course learning'}</p><h3>${labels[i]}</h3><p>${s}</p>${i===n+2?'<span class="stage-tag">Selected course</span>':''}</article>`).join('')}</div></section><div class="learning-layout"><section class="learning-card" aria-labelledby="entry-title"><p class="entry-label">Sample classroom entry point · ${code}</p><h2 id="entry-title">Notice, reason, explain.</h2><p class="prompt">${t.prompt[n]}</p><div class="support"><h3>Build understanding</h3><p>${t.support}</p></div><details class="reveal"><summary>Show a possible solution</summary><p>${t.solution[n]}</p></details></section><aside class="learning-card"><h2>What to listen and look for</h2><ul>${t.look.map(x=>`<li>${x}</li>`).join('')}</ul><div class="support"><h3>Make the thinking visible</h3><p>Invite a drawing, model, explanation, or calculation. Compare strategies and ask: “How could we check?”</p></div></aside></div><aside class="teacher-note"><p><strong>Teacher planning draft:</strong> Grade 7–8 cards identify broad foundation connections, not a complete list of expectations. MAT1L/MAT2L cards are proposed teaching choices awaiting local expectation mapping. Support may begin earlier than Grade 7 when needed. <a href="#sources">View sources</a>.</p></aside><div class="topic-next"><a href="#course/${code}">All ${code} topics</a><a href="#course/MAT1L">Explore MAT1L expectations</a><button class="print-button" id="print">Print topic</button></div>`;
    document.getElementById('print').addEventListener('click',()=>window.print());
    document.title=`${t.name} · ${code} | HDSB Mathematics`;
  }
  function sources(){
    main.innerHTML=`${crumbs([{text:'Curriculum & planning notes'}])}<section class="course-hero"><p class="eyebrow">Teacher planning</p><h1>Curriculum &amp; planning notes</h1><p class="lead">MAT1L and MAT2L curriculum quotations and source information.</p></section><section class="source-box"><h2>MAT1L and MAT2L: exact curriculum wording</h2><p>Both curriculum navigators preserve the wording, codes, examples, and punctuation of the overall and specific expectations. Layout whitespace is normalized. Fractions and measurement notation lost during document conversion were checked against the original PDF.</p><p>Source: <a href="https://www.edugains.ca/files/resources/curriculumdocuments/ldcc_math_9_10.pdf">Locally Developed Compulsory Credit Courses, Grades 9 and 10: Mathematics (2005)</a>, MAT1L printed pages 13–18 (PDF pages 17–22); MAT2L printed pages 20–23 (PDF pages 24–27).</p><p>Source for the Financial Literacy addition: <cite>Toronto District School Board, Resubmission with Financial Literacy Expectations, November 2026</cite>, supplied for this project. Its one overall expectation and six specific expectations are quoted separately. The submission does not establish HDSB approval.</p></section><section class="source-box"><h2>How the expectations are organized</h2><p>The source’s strand names and specific-expectation subgroup headings are retained. Specific blocks appear beneath their corresponding overall expectations as a navigation arrangement. The source’s literacy overall expectations have no separate numbered block of specific expectations; all specific blocks for that strand are repeated beneath them, with an explanation. Counts use unique expectation codes.</p><p>The grouping is a website navigation choice. It does not change the curriculum wording or establish an official one-to-one mapping. Search matches wording, headings, and codes. Direct expectation links open the relevant group.</p></section><section class="source-box"><h2>Course coverage</h2><p>Both courses now use the source expectations. MAT1L includes 14 overall and 80 specific expectations; MAT2L includes 12 overall and 58 specific expectations. Counts include the separately identified TDSB financial literacy additions. Earlier draft topic links open the appropriate curriculum navigator.</p></section><section class="source-box"><h2>Grades 7–10 scope and sequence</h2><p>The <a href="#progression">scope-and-sequence view</a> connects selected Grade 7 and 8 expectations from Ontario Mathematics (2020) with selected MAT1L and MAT2L expectations. Elementary wording is quoted from the <a href="https://www.dcp.edu.gov.on.ca/en/curriculum/elementary-mathematics">Ontario curriculum</a>; secondary wording is read directly from the same quotation data used by the course pages.</p><p>This is a selected set of connections, not complete coverage, a prescribed teaching order, or an official mapping. MAT1L consolidates earlier learning; foundations may begin before Grade 7. The displayed financial literacy expectations have the same wording in both courses.</p></section><section class="source-box"><h2>Publication status</h2><p>This is an HDSB-branded curriculum hub. Quoting the source documents does not establish board approval of the website. The logo is sourced from the <a href="https://www.hdsb.ca/">HDSB website</a>.</p><p>Linked teaching resources and authored classroom suggestions are distinguished from curriculum quotations.</p></section><a class="inline-link" href="#course/MAT1L">Explore MAT1L</a>`;
    document.title='Curriculum & Planning Notes | HDSB Mathematics';
  }
  function render(){
    const parts=location.hash.slice(1).split('/');
    if(!parts[0])home();
    else if(parts[0]==='sources')sources();
    else if(parts[0]==='progression' && parts.length===1)window.renderProgression(main,crumbs);
    else if(parts[0]==='course'&&courses[parts[1]])course(parts[1]);
    else if(parts[0]==='expectation'&&courses[parts[1]]&&window[parts[1]+'_CURRICULUM'].strands.some(s=>[...s.overall,...s.groups.flatMap(g=>g.expectations)].some(e=>e.code===parts[2])))window.renderCurriculum(main,crumbs,switches,parts[1],parts[2]);
    else if(parts[0]==='topic'&&courses[parts[1]]&&topics.some(t=>t.id===parts[2]))topic(parts[1],parts[2]);
    else {main.innerHTML=`<section class="hero"><h1>Page not found</h1><p>Choose a course or topic from the hub.</p><a href="#">Return to the hub</a></section>`;document.title='Page not found | HDSB Mathematics';}
    window.scrollTo(0,0);
    main.focus({preventScroll:true});
  }
  window.addEventListener('hashchange',render);
  render();
})();
