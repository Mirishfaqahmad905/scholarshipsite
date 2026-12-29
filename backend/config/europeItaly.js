// Europe & Italy scholarships with official-source links only.
// Deadlines are next-cycle planning dates; confirm the current call
// on the official portal. Descriptions are original summaries.
const base = (x) => ({
  degreeLevel: 'Masters', fundingType: 'Fully Funded', status: 'open', featured: true,
  description: `${x.title} is listed from its official source. Confirm eligibility, benefits, documents, and the exact closing date on the official portal before applying.`,
  ...x,
});
export const europeItalyScholarships = [
  base({ _id: 'eu-invest-italy-2027', title: 'Invest Your Talent in Italy Scholarship 2027', university: 'Italian Ministry of Foreign Affairs (MAECI)', country: 'Italy', deadline: '2027-02-28', officialLink: 'https://investyourtalentapplication.esteri.it/', applyLink: 'https://investyourtalentapplication.esteri.it/' }),
  base({ _id: 'eu-maeci-italy-2027', title: 'Italian Government MAECI Scholarship 2027', university: 'Italian Ministry of Foreign Affairs (MAECI)', country: 'Italy', deadline: '2027-06-30', officialLink: 'https://www.esteri.it/en/opportunita/borse-di-studio/', applyLink: 'https://www.esteri.it/en/opportunita/borse-di-studio/' }),
  base({ _id: 'eu-bologna-action-2027', title: 'University of Bologna Unibo Action Scholarship 2027', university: 'University of Bologna', country: 'Italy', deadline: '2027-05-31', fundingType: 'Partially Funded', officialLink: 'https://www.unibo.it/en/study/fees-and-scholarships', applyLink: 'https://www.unibo.it/en/study/fees-and-scholarships' }),
  base({ _id: 'eu-padua-excellence-2027', title: 'University of Padua International Excellence Scholarship 2027', university: 'University of Padua', country: 'Italy', deadline: '2027-02-28', officialLink: 'https://www.unipd.it/en/scholarships', applyLink: 'https://www.unipd.it/en/scholarships' }),
  base({ _id: 'eu-polimi-merit-2027', title: 'Politecnico di Milano Merit-Based Scholarship 2027', university: 'Politecnico di Milano', country: 'Italy', deadline: '2027-03-31', fundingType: 'Partially Funded', officialLink: 'https://www.polimi.it/en/international-prospective-students/laurea-magistrale-equivalent-to-master-of-science/scholarships', applyLink: 'https://www.polimi.it/en/international-prospective-students/laurea-magistrale-equivalent-to-master-of-science/scholarships' }),
  base({ _id: 'eu-dsu-tuscany-2027', title: 'DSU Tuscany Regional Scholarship Italy 2027', university: 'DSU Toscana', country: 'Italy', deadline: '2027-09-30', officialLink: 'https://www.dsu.toscana.it/', applyLink: 'https://www.dsu.toscana.it/' }),
  base({ _id: 'eu-daad-epos-2027', title: 'DAAD EPOS Scholarship Germany 2027', university: 'DAAD', country: 'Germany', deadline: '2027-10-31', officialLink: 'https://www.daad.de/en/studying-in-germany/scholarships/', applyLink: 'https://www.daad.de/en/studying-in-germany/scholarships/' }),
  base({ _id: 'eu-swedish-institute-2027', title: 'Swedish Institute Scholarship for Global Professionals 2027', university: 'Swedish Institute', country: 'Sweden', deadline: '2027-02-28', officialLink: 'https://si.se/en/apply/scholarships/swedish-institute-scholarships-for-global-professionals/', applyLink: 'https://si.se/en/apply/scholarships/swedish-institute-scholarships-for-global-professionals/' }),
  base({ _id: 'eu-vlir-uos-2027', title: 'VLIR-UOS Scholarship Belgium 2027', university: 'VLIR-UOS', country: 'Belgium', deadline: '2027-02-28', officialLink: 'https://www.vliruos.be/en/scholarships', applyLink: 'https://www.vliruos.be/en/scholarships' }),
  base({ _id: 'eu-nawa-poland-2027', title: 'NAWA Banach Scholarship Poland 2027', university: 'Polish National Agency for Academic Exchange (NAWA)', country: 'Poland', deadline: '2027-03-31', officialLink: 'https://nawa.gov.pl/en/', applyLink: 'https://nawa.gov.pl/en/' }),
];
