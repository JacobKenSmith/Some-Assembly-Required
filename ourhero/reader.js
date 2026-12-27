const e = value => String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const {source,parts,annotations,stats}=OURHERO;
document.querySelector('#intro').textContent=OURHERO.intro;
document.querySelector('#method').textContent=OURHERO.method;
document.querySelector('#gap').textContent=OURHERO.sourceGaps;
document.querySelector('#statistics').textContent=stats.annotationRecords+' annotated passages and editorial marks across '+stats.annotatedParagraphs+' manifesto paragraphs; includes '+stats.footnoteComments+' comments in original footnotes.';
document.querySelector('#parts').innerHTML=parts.map(p=>`<a href="#part-${p.number}">Part ${e(p.label)} · §§${e(p.paragraphRange)}</a>`).join('');
document.querySelector('#records').innerHTML=parts.map(p=>`<section id="part-${p.number}"><h2>Part ${e(p.label)}</h2><p class="metadata source-meta">Message-ID: ${e(p.messageId)}<br>Archived in ${e(p.archive)} · posted 28 September 1999</p>${annotations.filter(r=>r.part===p.number).map(r=>`<article id="${e(r.id)}"><header><a href="../index.html#p${r.paragraph}/${e(r.id)}">§${r.paragraph}${r.footnote?' · original footnote '+r.footnote:''}</a><span class="metadata">${r.editorial?'Editorial mark':r.footnote?'Footnote commentary':'Inline commentary'}${r.closed?'':' · closing bracket absent in archive'}</span></header><p class="anchor">Reading-text anchor: ${e(r.anchor.text)}</p><blockquote>${e(r.comment)}</blockquote></article>`).join('')}</section>`).join('');
if(location.hash) requestAnimationFrame(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView());
