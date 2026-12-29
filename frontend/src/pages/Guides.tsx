import React from 'react';
import { Link, useParams } from 'react-router-dom';

type Guide = { slug: string; title: string; excerpt: string; minutes: number; sections: { heading: string; paragraphs: string[] }[] };

// Original CSC-focused guides written for Global Scholarship Portal by
// Mir Ishfaq Ahmad. General guidance only; official CSC and university
// pages control each cycle rules.
export const GUIDES: Guide[] = [
  {
    slug: 'csc-type-a-vs-type-b-explained',
    title: 'CSC Type A vs Type B Scholarships Explained Simply',
    excerpt: 'The two main Chinese Government Scholarship routes differ in who nominates you, how much choice you have, and where deadlines are set.',
    minutes: 7,
    sections: [
      { heading: 'What Type A means in practice', paragraphs: [
        'Type A is commonly used for applications routed through a dispatching authority, such as an embassy, a ministry, or another body authorised in your country. You do not simply choose a university and wait; the authority reviews, ranks, or nominates candidates according to its own process and quota. That extra layer is why two students applying for the same degree can face different deadlines in different countries.',
        'Because nomination matters, the most important document in a Type A application may be the one your local authority asks for, not the one a university advertises. Read the embassy or ministry notice first, note whether it requires a pre-application form, an interview, or a specific agency number, and only then complete the CSC portal application.',
      ]},
      { heading: 'What Type B means in practice', paragraphs: [
        'Type B is commonly used for applications made directly to a Chinese university that holds CSC places. The university reviews your file, may interview you, and recommends selected candidates. Your choice of university therefore matters much more: you are competing inside that institution pool, in that discipline, in that year.',
        'A strong Type B strategy starts with fit. Choose programs where your previous degree, grades, language preparation, and research plan match what the department actually teaches. Applying to a famous university with a weak subject match is usually worse than applying to a solid university where your background is exactly what the program needs.',
      ]},
      { heading: 'Agency numbers and why they confuse everyone', paragraphs: [
        'The CSC portal asks for an agency number that identifies the dispatching authority or university receiving your application. Entering the wrong number can send a complete file to the wrong place. Copy the number from the official notice for the route you are using, and screenshot the page where you found it so you can re-check before submission.',
        'If an agent offers to sell you an agency number or a guaranteed nomination, walk away. Agency numbers are published for applicants to use; they are not private keys. What cannot be bought honestly is selection, and any promise of guaranteed CSC admission should be treated as a scam warning.',
      ]},
      { heading: 'Which route should you choose?', paragraphs: [
        'If your country runs a visible Type A nomination process and you meet its criteria, apply through it properly and on time. If you have a strong academic match with a specific university, a supervisor interest, or a pre-admission process, Type B may suit you better. Some students prepare both routes where the rules allow it, but never submit contradictory information in different applications.',
        'Whichever route you choose, keep one master folder with your passport, transcripts, degree certificates, study plan, recommendation letters, language evidence, and medical form. The route changes who reads the file first; it does not reduce the need for a complete, truthful file.',
      ]},
    ],
  },
  {
    slug: 'csc-application-documents-checklist',
    title: 'CSC Application Documents: A Calm Checklist Before You Submit',
    excerpt: 'Transcripts, study plan, recommendations, medical form, and language evidence — what to prepare, how to name files, and mistakes that cause rejection.',
    minutes: 8,
    sections: [
      { heading: 'Build the folder before opening the portal', paragraphs: [
        'Most CSC stress comes from uploading documents in a hurry. Prepare a single folder first, with clear file names that include your name and the document type. Keep colour scans that are readable at normal zoom, and check that every page of a transcript is present, including pages that explain the grading scale.',
        'If your documents are not in Chinese or English, arrange translations through a recognised translator and keep both versions together. A translation without the original, or an original without the translation, forces a reviewer to guess — and reviewers rarely guess in your favour.',
      ]},
      { heading: 'The study plan is not a formality', paragraphs: [
        'For master and doctoral applicants, the study or research plan is where the committee sees whether you understand the field you are entering. State your background briefly, define a focused topic, explain the methods or courses you need, and show a realistic timeline by semester or year. Length requirements vary, so follow the notice for your route rather than a template from social media.',
        'Avoid copying a sample plan. Committees read similar text every year, and copied plans usually contain details that do not match the applicant transcript. A shorter plan that connects your past courses to your proposed topic is more convincing than a long plan about a field you have never studied.',
      ]},
      { heading: 'Recommendations and language evidence', paragraphs: [
        'Choose referees who have actually taught or supervised you and can describe specific work. Give them your CV, transcript, proposed program, and deadline at least three weeks early. A signed letter on institutional letterhead with contact details carries more weight than a generic letter from a senior person who barely knows you.',
        'Language requirements depend on the language of instruction. Chinese-taught programs may require HSK evidence or a preparatory year, while English-taught programs may ask for IELTS, TOEFL, or a medium-of-instruction letter where accepted. Never assume a waiver exists; find the sentence that grants it on the university page.',
      ]},
      { heading: 'Final checks that prevent silly rejections', paragraphs: [
        'Confirm that your passport will remain valid for the period required, that names match across every document, and that dates of birth are consistent. Complete the foreigner physical examination form at a recognised facility and check its validity window, because an expired medical form can invalidate an otherwise strong file.',
        'Before pressing submit, download or print the completed application summary and read it as a stranger would. Check the agency number, program choice, degree level, and contact email twice. After submission, keep the application number and screenshots safely; you will need them for university emails and visa steps later.',
      ]},
    ],
  },
  {
    slug: 'choosing-a-csc-university-and-pre-admission',
    title: 'Choosing a CSC University and Understanding Pre-Admission Letters',
    excerpt: 'Rankings are not a strategy. How to shortlist Chinese universities by subject fit, language, city cost, and supervisor alignment.',
    minutes: 7,
    sections: [
      { heading: 'Start with the subject, not the ranking table', paragraphs: [
        'A university can be excellent overall and still be the wrong place for your topic. Read the program page for the exact degree you want: required background, core courses, language of instruction, and whether international students are admitted to that major in the current cycle. Departments sometimes pause a major for CSC applicants even while the university remains on general lists.',
        'Make a shortlist of five to eight universities and score each one on subject fit, language readiness, supervisor or laboratory relevance, city living cost, and deadline. This simple table stops you from applying only to the three most famous names, where competition is fiercest and fit may be weakest.',
      ]},
      { heading: 'What a pre-admission letter does and does not do', paragraphs: [
        'Some universities issue a pre-admission or acceptance-intention letter after reviewing your documents. It can strengthen a CSC file because it shows the university is willing to receive you if funding is approved. It is not the scholarship itself, it is not a visa, and it does not guarantee final selection by CSC or by a dispatching authority.',
        'Request such a letter through the university official admissions channel, with a concise email that includes your degree, grades, proposed major, language evidence, and study plan. Do not pay unofficial intermediaries for letters, and verify any letter you receive by contacting the university through the email address published on its own website.',
      ]},
      { heading: 'Emailing supervisors without harming your chances', paragraphs: [
        'For research degrees, a focused email to a potential supervisor can help you understand whether your topic fits the group. Keep it short: who you are, what you studied, the topic you propose, why it connects to their recent work, and one clear question about whether they are accepting students. Attach a CV and transcript, not a large bundle of unrelated files.',
        'Do not send the same mass email to an entire department, do not claim funding you do not have, and do not ask a professor to guarantee a scholarship. Professors can support an application; they do not control national quotas. Politeness and precision are remembered.',
      ]},
      { heading: 'City, climate, and daily life are academic factors', paragraphs: [
        'You will live where you study for two to four years. Consider winter temperature, distance from an international airport, availability of halal or vegetarian food if that matters to you, dormitory rules, and whether the stipend realistically covers local costs. A slightly less famous university in a city you can afford may produce a better degree than a famous name that leaves you anxious about money.',
        'Finally, keep your choices honest and consistent. If you tell one university you are committed to its program and another the opposite, both may discover the contradiction. Apply where you would genuinely enrol, prepare documents that match that story, and let fit do the persuading.',
      ]},
    ],
  },
];

GUIDES.push({ slug: 'writing-a-csc-study-plan', title: 'Writing a CSC Study Plan That Sounds Like You', excerpt: 'A study plan should connect your past courses to a focused topic, a realistic timeline, and a credible reason for studying in China.', minutes: 7, sections: [ { heading: 'Start with the question you want to answer', paragraphs: ['A weak study plan lists subjects the applicant hopes to study. A stronger plan begins with a question: what problem will your training help you investigate, and why does it matter where you come from? The question does not need to promise a breakthrough. It needs to be narrow enough to guide course choices and honest enough to match your transcript.', 'Write the first paragraph as if the reviewer has thirty seconds. Name your degree background, the field you are entering, and the topic you want to explore. If that paragraph could belong to any applicant in any country, rewrite it until it could only belong to you.'] }, { heading: 'Connect past courses to future methods', paragraphs: ['Committees look for continuity. Mention the courses, projects, laboratory work, fieldwork, or professional tasks that prepared you for the proposed program, and explain what each one taught you. Then name the methods, tools, or theories you still need to learn in China and where the program teaches them.', 'Avoid claiming skills you cannot demonstrate. If you mention programming, statistics, GIS, laboratory techniques, or a language, be ready to show coursework or work that supports the claim.'] }, { heading: 'Give a timeline that respects the degree length', paragraphs: ['Divide the plan by semester or year. Early terms usually cover coursework and language preparation, middle terms develop the research design, and final terms focus on the thesis or project. Check the actual program structure before writing this section so your timeline matches the degree you chose.', 'Include milestones you control, such as completing a literature review, collecting data, or submitting a draft chapter. Do not promise publications or partnerships that depend on people who have not agreed to work with you.'] }, { heading: 'Explain why China, and what happens after', paragraphs: ['Say specifically what studying in China adds: a research group, a dataset, an industry, a language environment, or a method that is difficult to access at home. Generic praise is pleasant but not persuasive on its own.', 'Close with the first realistic step after graduation and keep the plan in your own voice. Remove borrowed sentences, and ask a teacher to read it for clarity rather than to rewrite it for you.'] } ] }); const byline = 'By Mir Ishfaq Ahmad, Editor, Global Scholarship Portal · December 26, 2026 · Original editorial guide';

GUIDES.push({slug:'how-to-choose-a-scholarship-shortlist',title:'How to Choose a Scholarship Shortlist You Can Actually Finish',excerpt:'A practical scoring method for turning a long list of grants into five serious applications, without chasing every deadline you see online.',minutes:7,sections:[{heading:'Start with eligibility, not prestige',paragraphs:['Most wasted applications fail before writing begins: wrong citizenship, wrong degree level, a graduation date outside the window, or a language requirement the applicant cannot meet in time. Before you read any essay prompt, copy the hard eligibility rules from the official page into a notebook and mark each one yes, no, or unsure. A single confirmed no removes the scholarship from your list, however famous it is.','Treat unsure as a task, not a hope. If the official page does not answer whether your degree subject counts, email the program office or check its frequently asked questions. Guessing on eligibility costs weeks that a realistic application could have used.']},{heading:'Score fit, funding, and effort',paragraphs:['Give each remaining scholarship three scores out of five. Fit asks whether your grades, subject background, and experience match what the program says it rewards. Funding asks what is genuinely covered: tuition only, or also living costs, travel, insurance, and visa fees. Effort asks how many new documents, tests, and references the application needs before its deadline.','A scholarship with modest funding but excellent fit often beats a famous full award where your profile is average. Committees fund people who match their stated purpose, so evidence of fit matters more than the size of the headline amount.']},{heading:'Check the real cost of applying',paragraphs:['Add up application fees, language tests, credential evaluations, translations, and document attestation. Some applicants spend more chasing partial awards than the award would save in the first term. Write the total next to each option so the comparison is honest.','Also count time. A reference letter, a research proposal, and a language test cannot all be produced in the final week. If two deadlines fall together, keep the stronger fit and let the other go early, while you can still write well.']},{heading:'Finish with five, then work backwards',paragraphs:['A shortlist of about five serious applications is enough for most people: one ambitious choice, three strong matches, and one safer option you would genuinely accept. For each, record the official link, deadline with time zone, required documents, and the date you will ask referees.','Work backwards from the earliest deadline and set your own deadline at least one week earlier. Portals slow down, uploads fail, and referees get busy. The applicants who finish calmly are rarely the ones who found the most scholarships; they are the ones who chose early and verified every rule at the source.']}]}); GUIDES.push({slug:'recommendation-letter-request-checklist',title:'Recommendation Letter Request Checklist: Ask Early, Ask Well',excerpt:'How to choose referees, what to send them, and how to follow up politely, while keeping the letter honest and in the referee own words.',minutes:6,sections:[{heading:'Choose people who saw your work',paragraphs:['A useful recommendation comes from someone who taught, supervised, or employed you and can describe specific work: a project you completed, a problem you solved, or progress they observed. A famous name who barely knows you usually writes a weaker letter than a lecturer who marked your best coursework.','Check the scholarship rules first. Some programs require academic referees only, some accept employers, and many reject letters from family members or fellow students. Following that rule matters more than collecting impressive titles.']},{heading:'Ask with time and an easy exit',paragraphs:['Ask at least three to four weeks before the deadline, earlier during holidays or examination periods. Explain the program, why you are applying, and the exact deadline and submission method. Give the referee a graceful way to decline if they cannot write a strong letter; a reluctant referee helps nobody.','Never write the letter for your referee to sign. Programs expect the referee own judgement, and submitting a letter you drafted as if it were theirs misrepresents your application. You may provide factual reminders, but the assessment and wording must be theirs.']},{heading:'Send a short briefing pack',paragraphs:['Make the task easy: send your CV, transcript summary, the program description, your statement draft, and three bullet points of work the referee personally saw. Include the deadline, the upload link or email instructions, and any word limit or form the program requires.','Keep the pack to a few pages. Referees are doing you a favour between other duties, so clear filenames and one short email beat a pile of attachments with no explanation.']},{heading:'Follow up once, then say thank you',paragraphs:['Send one polite reminder about a week before the deadline, and a final short note two days before only if the portal still shows the letter as missing. After submission, thank the referee and later tell them the outcome, whatever it is.','Keep a simple tracker with referee names, dates asked, deadlines, and confirmation status for each application. That small habit prevents the most common recommendation failure: discovering on the final day that a letter was never uploaded.']}]}); export const GuidesPage: React.FC = () => (
  <main className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-6">
    <h1 className="text-3xl font-black">CSC & Scholarship Guides</h1>
    <p className="opacity-80">Original guides written for Global Scholarship Portal, focused on Chinese Government CSC applications. Official CSC and university pages control each cycle rules.</p>
    <div className="grid gap-5 md:grid-cols-3">
      {GUIDES.map((g) => (
        <article key={g.slug} className="rounded-3xl border border-slate-200 bg-white p-6 space-y-3 shadow-sm text-slate-800">
          <p className="text-xs font-bold uppercase tracking-wide text-amber-700">{g.minutes} min read</p>
          <h2 className="text-lg font-bold"><Link className="hover:underline" to={`/guides/${g.slug}`}>{g.title}</Link></h2>
          <p className="text-sm leading-relaxed opacity-80">{g.excerpt}</p>
          <Link className="text-sm font-bold text-amber-700 hover:underline" to={`/guides/${g.slug}`}>Read guide</Link>
        </article>
      ))}
    </div>
  </main>
);

export const GuidePage: React.FC = () => {
  const { slug } = useParams();
  const guide = GUIDES.find((g) => g.slug === slug);
  if (!guide) return <main className="max-w-3xl mx-auto px-4 py-16"><h1 className="text-2xl font-black">Guide not found</h1><p className="mt-3"><Link className="underline" to="/guides">Browse all guides</Link></p></main>;
  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
      <nav className="text-xs opacity-70 mb-4"><Link to="/">Home</Link> / <Link to="/guides">Guides</Link> / {guide.title}</nav>
      <article className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 space-y-5 shadow-sm text-slate-800">
        <h1 className="text-3xl font-black leading-tight">{guide.title}</h1>
        <p className="text-sm opacity-70">{'By Mir Ishfaq Ahmad, Editor, Global Scholarship Portal · December 27, 2026 · Original editorial guide'} · {guide.minutes} min read</p>
        <p className="leading-relaxed">{guide.excerpt}</p>
        {guide.sections.map((s) => (
          <section key={s.heading} className="space-y-3">
            <h2 className="text-xl font-bold pt-2">{s.heading}</h2>
            {s.paragraphs.map((p, i) => <p key={i} className="leading-relaxed">{p}</p>)}
          </section>
        ))}
        <hr />
        <p className="text-sm">More original guides: {GUIDES.filter((g) => g.slug !== guide.slug).map((g) => <span key={g.slug}><Link className="underline" to={`/guides/${g.slug}`}>{g.title}</Link>{' · '}</span>)}</p>
      </article>
    </main>
  );
};
