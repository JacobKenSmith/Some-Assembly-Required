// Add this edition as a separate source without rewriting the existing data exports.
function mergeOurhero(edition, archive) {
  if (edition.sources.some(s => s.id === archive.source.id)) return;
  edition.sources.push(archive.source);
  const pmap = new Map(edition.paragraphs.map(p => [p.n, p]));
  const affected = new Set();
  for (const r of archive.annotations) {
    const paragraph = pmap.get(r.paragraph);
    if (!paragraph || Array.from(paragraph.text).slice(r.anchor.start,r.anchor.end).join('') !== r.anchor.text)
      throw new Error('OURHERO anchor mismatch: '+r.id);
    edition.annotations.push({
      id:r.id, source:archive.source.id, paras:[r.paragraph],
      title:r.locator, kind:r.editorial?'Bracketed editorial mark':r.footnote?'Comment on original footnote':'Inline commentary',
      body:'', locator:r.locator, excerpt:r.comment, part:r.part,
      closed:r.closed, footnote:r.footnote, editorial:r.editorial, archiveOffset:r.archiveOffset
    });
    paragraph.anchors ||= [];
    paragraph.anchors.push({id:r.id,start:r.anchor.start,end:r.anchor.end,text:r.anchor.text,annotationIds:[r.id]});
    if (!paragraph.sources.includes(archive.source.id)) paragraph.sources.push(archive.source.id);
    affected.add(paragraph.n);
  }
  // Merge only overlapping ranges, keeping all legacy response IDs and adding
  // the new ones. Preserve existing nonoverlapping ranges and response links.
  for (const n of affected) {
    const p=pmap.get(n), merged=[], chars=Array.from(p.text);
    for (const a of p.anchors.slice().sort((a,b)=>a.start-b.start||a.end-b.end)) {
      const last=merged.at(-1);
      if(last && a.start<last.end) {
        last.end=Math.max(last.end,a.end);
        last.annotationIds=Array.from(new Set([...last.annotationIds,...a.annotationIds]));
      } else merged.push({...a,annotationIds:[...a.annotationIds]});
    }
    p.anchors=merged.map((a,i)=>({...a,id:'a'+i,text:chars.slice(a.start,a.end).join('')}));
  }
}
mergeOurhero(EDITION, OURHERO);
