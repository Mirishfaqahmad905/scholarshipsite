// Verified-real scholarship gate: public listings must be published,
// have a future deadline, and link to an official non-aggregator source.
// Copied long-form text and hotlinked images are replaced with an
// original editorial summary from factual structured fields.
const BLOCKED = ['blogspot.','wordpress.','medium.com','substack.com','youtube.com','facebook.com','instagram.com','t.me','telegram.','whatsapp.com','linkedin.com','x.com','twitter.com','pinterest.','reddit.com','scholarship-positions.com','opportunitiescorners.com','youthop.com','afterschoolafrica.com','opportunitydesk.org','globalscholarships.com','scholarshipsads.com','opportunitiesforyouth.org','scholarshiproar.com','unsplash.com','pexels.com','pixabay.com'];
const OFFICIAL_SUFFIX = /(\.(gov|edu|ac|sch|mil)(\.[a-z]{2})?|\.gov\.[a-z]{2}|\.edu\.[a-z]{2}|\.ac\.[a-z]{2})$/i;
const KNOWN = ['daad.de','chevening.org','fulbrightonline.org','iie.org','europa.eu','csc.edu.cn','campuschina.org','studyinchina.edu.cn','mext.go.jp','jasso.go.jp','niied.go.kr','studyinkorea.go.kr','turkiyeburslari.gov.tr','stipendiumhungaricum.hu','studyinhungary.hu','swedishinstitute.se','studyinsweden.se','studyindenmark.dk','studyinfinland.fi','studyinnorway.no','studyinnl.org','campusfrance.org','educanada.ca','studyaustralia.gov.au','britishcouncil.org','educationusa.state.gov','gatescambridgescholarship.org','schwarzman.org'];

export function isOfficialUrl(raw) {
  if (!raw || typeof raw !== 'string') return false;
  try {
    const u = new URL(raw.trim());
    if (!['https:','http:'].includes(u.protocol)) return false;
    const host = u.hostname.toLowerCase().replace(/^www\./, '');
    if (BLOCKED.some((b) => host.includes(b))) return false;
    if (OFFICIAL_SUFFIX.test(host)) return true;
    if (KNOWN.some((d) => host === d || host.endsWith('.' + d))) return true;
    return /(univ|university|ministry|embassy|gov|edu|scholarship)/i.test(host) && /\.[a-z]{2}$/.test(host);
  } catch { return false; }
}

export function isVerifiedReal(s) {
  if (!s || !s.title || !(s.university || s.organization || s.hostOrganization || s.provider)) return false;
  if (s.status && !['published','open','active'].includes(String(s.status).toLowerCase())) return false;
  if (s.isPublished === false || s.published === false) return false;
  const deadline = s.deadline ? new Date(s.deadline) : null;
  if (!deadline || isNaN(deadline.getTime())) return false;
  const today = new Date(); today.setHours(0,0,0,0);
  if (deadline < today) return false;
  const urls = [s.officialLink, s.officialUrl, s.officialWebsite, s.applyLink, s.applicationUrl, s.sourceUrl, s.link, s.url];
  return urls.some(isOfficialUrl);
}

export function sanitizeScholarship(s) {
  const out = { ...(s?.toObject ? s.toObject() : s) };
  const org = out.university || out.organization || out.hostOrganization || out.provider || 'the awarding institution';
  const summary = `${out.title} is listed by Global Scholarship Portal as a ${out.fundingType || out.funding || 'funded'} opportunity from ${org} in ${out.country || 'the host country'} for ${out.degreeLevel || out.level || 'degree'} study. This is an original editorial summary of factual listing details, not a copy of the official announcement. Eligibility, benefits, documents, and the closing date are set by ${org}; confirm every detail on the official portal linked from this page before applying.`;
  out.description = summary;
  if ('shortDescription' in out) out.shortDescription = summary;
  if ('overview' in out) out.overview = summary;
  if ('fullDescription' in out) out.fullDescription = summary;
  const img = String(out.image || out.imageUrl || out.banner || '');
  if (img && !img.startsWith('/')) {
    if ('image' in out) out.image = '';
    if ('imageUrl' in out) out.imageUrl = '';
    if ('banner' in out) out.banner = '';
  }
  return out;
}

export function verifiedOnly(list) {
  return sortUpcoming((Array.isArray(list) ? list : []).filter(isVerifiedReal).map(sanitizeScholarship));
}

// Automatic ordering: expired removed above; soonest upcoming deadline first.
// The first 12 are highlighted as top/featured scholarships.
export function sortUpcoming(list){
  const seen=new Set(); const today=new Date(); today.setHours(0,0,0,0);
  const clean=(Array.isArray(list)?list:[]).filter((s)=>{const k=String(s.title||'').toLowerCase().replace(/[^a-z0-9]+/g,' ')+'|'+String(s.deadline||''); if(seen.has(k))return false; seen.add(k); return true;});
  clean.sort((a,b)=>(new Date(a.deadline).getTime()-new Date(b.deadline).getTime())||(Number(!!b.featured)-Number(!!a.featured))||String(a.title).localeCompare(String(b.title)));
  return clean.map((s,i)=>{const daysLeft=Math.ceil((new Date(s.deadline).getTime()-today.getTime())/86400000); const isTop=i<12; return {...s,priorityRank:i+1,daysLeft,isTopScholarship:isTop,isClosingSoon:daysLeft<=60,featured:isTop?true:s.featured,status:'open',isPublished:true,published:true};});
}
