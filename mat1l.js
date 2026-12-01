(() => {
  'use strict';
  const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const searchable = value => value.toLocaleLowerCase().replace(/\s+/g, ' ').trim();
  const matches = (expectation, query) => searchable(`${expectation.code} ${expectation.text}`).includes(query);


  // Exact elementary curriculum references supplied in Ministry Appendix A (Nov 30, 2026).
  const MINISTRY_SUPPORT_LINKS = {
    "FI1.01": [
      {
        "code": "4F1.3",
        "url": "https://www.dcp.edu.gov.on.ca/en/curriculum/elementary-mathematics/grades/g4-math/strand-f/f1#f1-3"
      }
    ],
    "FI1.02": [
      {
        "code": "5F1.3",
        "url": "https://www.dcp.edu.gov.on.ca/en/curriculum/elementary-mathematics/grades/g5-math/strand-f/f1#f1-3"
      },
      {
        "code": "6F1.2",
        "url": "https://www.dcp.edu.gov.on.ca/en/curriculum/elementary-mathematics/grades/g6-math/strand-f/f1#f1-2"
      },
      {
        "code": "6F1.3",
        "url": "https://www.dcp.edu.gov.on.ca/en/curriculum/elementary-mathematics/grades/g6-math/strand-f/f1#f1-3"
      }
    ],
    "FI1.03": [
      {
        "code": "5F1.4",
        "url": "https://www.dcp.edu.gov.on.ca/en/curriculum/elementary-mathematics/grades/g5-math/strand-f/f1#f1-4"
      }
    ],
    "FI1.04": [
      {
        "code": "7F1.1",
        "url": "https://www.dcp.edu.gov.on.ca/en/curriculum/elementary-mathematics/grades/g7-math/strand-f/f1#f1-1"
      }
    ],
    "FI1.05": [
      {
        "code": "8F1.6",
        "url": "https://www.dcp.edu.gov.on.ca/en/curriculum/elementary-mathematics/grades/g8-math/strand-f/f1#f1-6"
      }
    ],
    "FI1.06": [
      {
        "code": "8F1.4",
        "url": "https://www.dcp.edu.gov.on.ca/en/curriculum/elementary-mathematics/grades/g8-math/strand-f/f1#f1-4"
      }
    ]
  };
  function ministrySupportLinks(expectationCode) {
    const links = MINISTRY_SUPPORT_LINKS[expectationCode];
    if (!links) return '';
    return `<div class="ministry-connections" role="group" aria-label="Ministry curriculum connections for ${escape(expectationCode)}"><p><strong>Ministry curriculum connections (Appendix A)</strong></p><p>${links.map(link => `<a href="${escape(link.url)}" target="_blank" rel="noopener noreferrer" aria-label="Ontario Grade ${escape(link.code[0])} curriculum expectation ${escape(link.code.slice(1))} (opens in a new tab)">${escape(link.code)}</a>`).join(' · ')}</p></div>`;
  }

  // Authored resource notes are kept separate from verbatim curriculum quotations.
  function resourceLinks(course, expectationCode) {
    const item = window.CURRICULUM_RESOURCES?.[course]?.[expectationCode];
    if (!item) return '';
    return `<div class="expectation-resources" role="group" aria-label="Resources for ${expectationCode}">
      ${ministrySupportLinks(expectationCode)}
      <p class="resources-label">Resources to explore</p>
      <div class="resource-grid">${item.links.map(link=>`<article class="resource-card">
        <p class="resource-format">${escape(link.format)}</p>
        <h5><a href="${escape(link.url)}" target="_blank" rel="noopener noreferrer" aria-label="${escape(link.title)} (opens in a new tab)">${escape(link.title)}</a></h5>
        <p class="resource-publisher">${escape(link.publisher)}</p><p>${escape(link.description)}</p>
      </article>`).join('')}</div>
      <p class="resource-use"><strong>Try in ${escape(course)}:</strong> ${escape(item.use)}</p>
      <p class="resource-scope">${escape(item.scope)}</p>
      <p class="resource-editorial">Suggested teaching supports, separate from the curriculum quotation. Links open in a new tab.</p>
    </div>`;
  }

  window.renderCurriculum = (main, crumbs, switches, code = 'MAT1L', selectedCode = '') => {
    const curriculum = window[code + '_CURRICULUM'];
    main.innerHTML = `${crumbs([{text:code}])}
      <section class="course-hero"><p class="eyebrow">Grade ${code==='MAT1L'?9:10} · Locally developed</p>
        <h1>Explore ${code}</h1><p class="lead">${escape(curriculum.description)}</p>${switches(code)}<p class="course-progression-link"><a href="#progression">Grades 7–10 scope and sequence</a></p></section>
      <aside class="teacher-note"><p>Curriculum expectations are quoted with their original codes and examples. Financial Literacy is identified separately as a Ministry requirement for both courses by September 2027; its navigation codes follow the TDSB submission. <a href="#sources">Source and organization notes</a>.</p></aside>
      <nav class="strand-nav" aria-label="${code} strands">${curriculum.strands.map(s=>`<a href="#expectation/${code}/${s.overall[0].code}">${escape(s.title)}</a>`).join('')}</nav>
      <section aria-labelledby="expectations-title">
        <div class="toolbar"><div><h2 id="expectations-title">Overall Expectations</h2><p>Open an overall expectation to explore the specific expectations beneath it.</p></div>
          <div class="search-wrap"><label for="expectation-search">Find an expectation</label><input id="expectation-search" type="search" placeholder="Search wording or code" autocomplete="off"></div></div>
        <div class="curriculum-actions"><p id="expectation-count" class="topic-count" role="status" aria-live="polite"></p><div><button type="button" id="expand-expectations">Expand all</button><button type="button" id="collapse-expectations">Collapse all</button></div></div>
        <div id="curriculum-strands"></div><p id="expectation-empty" class="empty" hidden>No expectations match. Try another word or code.</p>
      </section>`;

    function draw(query = '') {
      const q = searchable(query), foundOverall = new Set(), foundSpecific = new Set();
      const html = curriculum.strands.map(strand => {
        const strandMatch = q && searchable(strand.title).includes(q);
        const overalls = strand.overall.map(overall => {
          const overallMatch = !q || strandMatch || matches(overall, q);
          const groups = strand.groups.filter(g => overall.groups.includes(g.id)).map(group => {
            const groupMatch = q && searchable(group.title).includes(q);
            const expectations = group.expectations.filter(e => overallMatch || groupMatch || matches(e, q));
            if (!expectations.length) return '';
            expectations.forEach(e => foundSpecific.add(e.code));
            return `<section class="specific-group" aria-labelledby="${overall.code}-${group.id}">
              <h4 id="${overall.code}-${group.id}">${escape(group.title)}</h4><p class="curriculum-stem">${escape(curriculum.intro)}</p>
              <ul class="specific-list">${expectations.map(e => { const resources = resourceLinks(code,e.code); const statement = `<span class="expectation-code">${e.code}</span><span aria-hidden="true"> – </span><span class="expectation-text">${escape(e.text)}</span>`; return `<li data-expectation="${e.code}">${resources ? `<details class="specific-expectation"><summary>${statement}</summary>${resources}<p class="expectation-permalink"><a href="#expectation/${code}/${e.code}">Link to ${e.code}</a></p></details>` : `<p><a class="expectation-code" href="#expectation/${code}/${e.code}" aria-label="Link to ${e.code}">${e.code}</a><span aria-hidden="true"> – </span><span class="expectation-text">${escape(e.text)}</span></p>`}</li>`; }).join('')}</ul></section>`;
          }).join('');
          if (!overallMatch && !groups) return '';
          foundOverall.add(overall.code);
          return `<details class="overall-expectation" id="${overall.code}" ${q?'open':''}>
            <summary><span class="overall-code">${overall.code}</span> • <span class="overall-text">${escape(overall.text)}</span></summary>
            <div class="specific-content"><h3>Specific Expectations</h3>
              ${overall.crosscutting?'<p class="crosscutting-note">The source lists this literacy expectation without a separate block of specific expectations. The strand’s specific expectations are repeated below for navigation.</p>':''}
              ${groups}</div></details>`;
        }).join('');
        if (!overalls) return '';
        const source = curriculum.sources[strand.source];
        return `<section class="curriculum-strand" aria-labelledby="strand-${strand.id}"><div class="strand-heading"><h2 id="strand-${strand.id}">${escape(strand.title)}</h2>
          <p class="source-caption">${strand.source==='ldcc-2005'?`<a href="${source.url}#page=${strand.pdfPages[0]}">2005 LDCC curriculum · pp. ${strand.pdfPages.map(p=>p-4).join('–')}</a>`:`<span class="submission-label">Ministry-required Financial Literacy · September 2027</span><span>Ministry overall expectation: F1. Navigation codes follow the November 2026 TDSB submission. HDSB approval of the revised course documents is not established.</span>`}</p></div>
          <p class="curriculum-stem">${escape(curriculum.intro)}</p>${overalls}</section>`;
      }).join('');
      document.getElementById('curriculum-strands').innerHTML = html;
      document.getElementById('expectation-count').textContent = `${foundOverall.size} overall expectation${foundOverall.size===1?'':'s'} · ${foundSpecific.size} specific expectation${foundSpecific.size===1?'':'s'}${q?' matching the search or shown for context':''} · unique codes`;
      document.getElementById('expectation-empty').hidden = foundOverall.size > 0;
    }
    draw();
    document.getElementById('expectation-search').addEventListener('input', event => draw(event.target.value));
    document.getElementById('expand-expectations').addEventListener('click', () => main.querySelectorAll('.overall-expectation').forEach(d => {d.open = true;}));
    document.getElementById('collapse-expectations').addEventListener('click', () => main.querySelectorAll('.overall-expectation, .specific-expectation').forEach(d => {d.open = false;}));
    document.title = `${code} Curriculum Expectations | HDSB Mathematics`;
    if (selectedCode) {
      const target = Array.from(main.querySelectorAll('[data-expectation]')).find(e => e.dataset.expectation === selectedCode) || document.getElementById(selectedCode);
      if (target) {
        const overall = target.closest('details');
        if (overall) overall.open = true;
        const specific = target.hasAttribute('data-expectation') ? target.querySelector('.specific-expectation') : null;
        if (specific) specific.open = true;
        target.classList.add('selected-expectation');
        // Wait for the router's page-level focus and scroll before selecting this expectation.
        requestAnimationFrame(() => {target.setAttribute('tabindex', '-1');target.focus({preventScroll:true});target.scrollIntoView({block:'center'});});
      }
    }
  };
})();
