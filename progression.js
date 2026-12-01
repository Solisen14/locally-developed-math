(() => {
  'use strict';
  const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  window.renderProgression = (main, crumbs) => {
    const data = window.CURRICULUM_PROGRESSION;
    const columns = [{label:'Grade 7',key:'7'},{label:'Grade 8',key:'8'},{label:'MAT1L · Grade 9',key:'MAT1L'},{label:'MAT2L · Grade 10',key:'MAT2L'}];
    const lookup = (key, code) => key === '7' || key === '8' ? data.foundation[key][code] : window[key+'_CURRICULUM'].strands.flatMap(s => s.groups.flatMap(g => g.expectations)).find(e => e.code === code);
    main.innerHTML = `${crumbs([{text:'Grades 7–10 scope and sequence'}])}
      <section class="course-hero"><h1>Grades 7–10 scope and sequence</h1><p class="lead">Compare selected curriculum expectations across Grade 7, Grade 8, MAT1L and MAT2L. Open a topic to see the connections.</p></section>
      <aside class="scope-note"><p>These are selected connections, not a complete course sequence or a prescribed teaching order. MAT1L consolidates earlier learning; support can begin before Grade 7. The topic groupings are navigation choices. Expectation wording is quoted exactly.</p><p>The financial literacy expectations shown here have the same wording in MAT1L and MAT2L. Their classroom applications can differ. They are drawn from the separately identified TDSB submission; HDSB approval is not established by that document.</p></aside>
      <nav class="scope-navigation" aria-label="Scope and sequence topics">${[...new Set(data.rows.map(r=>r.group))].map(group=>`<a href="#progression-${data.rows.find(r=>r.group===group).id}" data-scope-group="${escape(group)}">${escape(group)}</a>`).join('')}</nav>
      <div class="scope-topics">${data.rows.map(row=>`<details class="scope-topic" id="progression-${row.id}"><summary><span>${escape(row.title)}</span><span class="scope-category">${escape(row.group)}</span></summary><div class="scope-content">${row.note?`<p class="scope-row-note">${escape(row.note)}</p>`:''}<div class="scope-grid">${columns.map((column,i)=>`<section class="scope-column" aria-label="${escape(row.title)} — ${escape(column.label)}"><h2>${escape(column.label)}</h2><ul>${row.codes[i].map(code=>{const e=lookup(column.key,code);return `<li><p class="scope-code">${i<2?escape(code):`<a href="#expectation/${column.key}/${code}">${escape(code)}</a>`}</p><p class="scope-expectation">${escape(e.text)}</p></li>`;}).join('')}</ul>${i<2?`<a class="scope-source" href="${escape(data.elementarySource)}">Ontario Mathematics (2020)</a>`:`<a class="scope-source" href="#course/${column.key}">All ${column.key} expectations</a>`}</section>`).join('')}</div></div></details>`).join('')}</div>
      <p class="scope-footer"><a href="#sources">Curriculum sources and organization notes</a></p>`;
    // Use local scrolling so these category links do not replace the app's hash route.
    main.querySelectorAll('[data-scope-group]').forEach(link=>link.addEventListener('click', event=>{
      event.preventDefault();
      const row=data.rows.find(r=>r.group===link.dataset.scopeGroup);
      const target=document.getElementById('progression-'+row.id);
      target.open=true;
      target.querySelector('summary').focus({preventScroll:true});
      target.scrollIntoView({block:'start'});
    }));
    document.title='Grades 7–10 Scope and Sequence | HDSB Mathematics Curriculum Hub';
  };
})();
