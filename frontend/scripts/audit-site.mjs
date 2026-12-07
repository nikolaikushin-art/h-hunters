import pw from '/usr/lib/node_modules/@playwright/test/index.js';
const { chromium } = pw;

const BASE = 'http://localhost:3000';

const uniq = (a) => [...new Set(a)];

const capabilities = [
  'assessment-referencing','contract-staffing','corporate-training','employee-relations',
  'employer-branding','end-of-service-benefits','executive-coaching','executive-search',
  'hr-outsourcing','hr-strategy-advisory','interim-management','international-recruitment',
  'labour-law-compliance','leadership-development','offer-onboarding','organisational-design',
  'payroll-management','performance-management','permanent-recruitment','rpo',
  'succession-planning','talent-mapping','visa-pro-services','volume-hiring','wage-protection-system','workforce-planning'
].map(s => `/capabilities/${s}`);

const sectors = ['real-estate-property','construction-infrastructure','engineering','hospitality-hotels','aviation-travel','banking-financial-services','investment-private-equity','insurance','legal-compliance','professional-services','technology-digital','retail-consumer','luxury-lifestyle','automotive','manufacturing','logistics-supply-chain','media-communications','healthcare-life-sciences','education','energy-utilities','infrastructure-transport','government-public-sector','sustainability-climate','social-impact-non-profit'].map(s=>`/sectors/${s}`);

const domestic = ['estate-manager','house-manager','personal-assistant','executive-assistant','private-chef','butler','housekeeper','laundry-specialist','domestic-supervisor','household-couple','family-office-staff','nanny','governess','private-tutor','chauffeur','gardener','maintenance-staff','security-personnel','caregiver','elderly-care','yacht-crew','villa-staff'].map(s=>`/domestic-staffing/${s}`);

const realestate = ['recruitment','brokerage-solutions','management-consultancy','sales-consultancy','property-management','technology','marketing-brand','training-programs','advisory-support','leasing-operations','developer-sales'].map(s=>`/real-estate/${s}`);

const about = uniq(['about-us','our-story','our-purpose','our-values','our-approach','leadership','our-people','global-network','governance','advisory-board','our-capabilities','industry-expertise','market-intelligence','research-insights','thought-leadership','client-impact','partnerships','sustainability','careers']).map(s=>`/about/${s}`);

const contact = uniq(['general-enquiries','business-enquiries','hire-talent','client-enquiries','client-support','media-enquiries','partnership-enquiries','partnerships','dubai','london','international','regional-offices','global-network','find-talent','consultancy-enquiry','business-partnership','real-estate-enquiry','candidate-enquiries','submit-a-cv','request-consultation','frequently-asked-questions']).map(s=>`/contact/${s}`);

const topLevel = ['/','/about','/contact','/brand-development','/consultancy','/digital-transformation','/domestic-staffing','/employers','/hospitality','/hr-solutions','/job-seekers','/management-consultancy','/people-hr-technology','/real-estate','/sectors','/services','/solutions','/talent','/training-programs','/web-it-consultancy'];

const routes = [...topLevel, ...capabilities, ...sectors, ...domestic, ...realestate, ...about, ...contact];

function stem(url){
  const path = (url.split('?')[0]) || url;
  const pex = path.match(/\/photos\/(\d+)\//);
  if (pex) return 'pex:'+pex[1];
  const un = path.match(/photo-[a-z0-9-]+/i);
  if (un) return un[0].toLowerCase();
  const fl = path.match(/flagged\/photo-[a-z0-9-]+/i);
  if (fl) return fl[0].toLowerCase();
  return path;
}

const launchOpts = { executablePath: '/usr/bin/google-chrome', args:['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'] };
let browser = await chromium.launch(launchOpts);
let page = await browser.newPage({ viewport:{width:1440,height:900} });

const perPage = {};       // route -> {stems:[], sameDup:n, sectionSig:[]}
const globalCount = {};   // stem -> count of pages it appears on

for (const r of routes){
  let data = null;
  for (let attempt=0; attempt<2 && !data; attempt++){
    try {
      try { await page.goto(BASE + r, { waitUntil:'networkidle', timeout:25000 }); }
      catch(e){ await page.goto(BASE + r, { waitUntil:'domcontentloaded', timeout:25000 }); }
      await page.waitForTimeout(700);
      // force lazy images to load by scrolling the full page
      await page.evaluate(async () => {
        await new Promise((res) => {
          let y = 0;
          const step = () => {
            window.scrollBy(0, 900);
            y += 900;
            if (y < document.body.scrollHeight + 1200) setTimeout(step, 90);
            else res(null);
          };
          step();
        });
      });
      await page.waitForTimeout(2200);
      await page.evaluate(() => window.scrollTo(0, 0));
      data = await page.evaluate(() => {
        const imgs = Array.from(document.querySelectorAll('main img, section img, article img'))
          .filter(i => !i.closest('header,footer,nav') && !i.classList.contains('brand-logo'))
          .filter(i => i.offsetParent !== null);
        const srcs = imgs.map(i => i.currentSrc || i.getAttribute('src') || '').filter(Boolean);
        const sections = Array.from(document.querySelectorAll('main section'));
        return { srcs, secCount: sections.length };
      });
    } catch(e){
      try { await browser.close(); } catch(_){}
      browser = await chromium.launch(launchOpts);
      page = await browser.newPage({ viewport:{width:1440,height:900} });
    }
  }
  if (!data){ perPage[r]={error:true}; process.stdout.write(`${r} ERROR\n`); continue; }
  const stems = data.srcs.map(stem);
  const counts = {};
  stems.forEach(s => counts[s]=(counts[s]||0)+1);
  const sameDup = Object.values(counts).filter(c=>c>1).reduce((a,c)=>a+(c-1),0);
  const uniqStems = uniq(stems);
  uniqStems.forEach(s => globalCount[s]=(globalCount[s]||0)+1);
  perPage[r] = { total: stems.length, unique: uniqStems.length, sameDup, secCount: data.secCount };
  process.stdout.write(`${r}  imgs:${stems.length} uniq:${uniqStems.length} sameDup:${sameDup} secs:${data.secCount}\n`);
}

try { await browser.close(); } catch(_){}

// Cross-page analysis
const allStems = Object.keys(globalCount);
const reusedStems = allStems.filter(s => globalCount[s] > 1);
const totalImgSlots = Object.values(perPage).reduce((a,p)=>a+(p.total||0),0);
const sameDupTotal = Object.values(perPage).reduce((a,p)=>a+(p.sameDup||0),0);

const summary = {
  routesAudited: routes.length,
  totalImageSlots: totalImgSlots,
  uniquePhotosUsed: allStems.length,
  photosReusedAcrossPages: reusedStems.length,
  sameePageDuplicatesTotal: sameDupTotal,
  topReused: reusedStems.map(s=>({stem:s,pages:globalCount[s]})).sort((a,b)=>b.pages-a.pages).slice(0,40),
  perPage
};
import('fs').then(fs => {
  fs.writeFileSync('/app/test_reports/_render_audit.json', JSON.stringify(summary,null,2));
  console.log('\n===== SUMMARY =====');
  console.log('Routes audited:', summary.routesAudited);
  console.log('Total rendered image slots:', totalImgSlots);
  console.log('Unique photos used:', allStems.length);
  console.log('Photos reused on >1 page:', reusedStems.length);
  console.log('Same-page duplicate count (should be 0):', sameDupTotal);
  console.log('Top reused (stem -> #pages):');
  summary.topReused.slice(0,25).forEach(t=>console.log('  ',t.pages, t.stem));
});
