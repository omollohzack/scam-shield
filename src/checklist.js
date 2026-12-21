export function checklist(result){
 const base=['Verify company on official website/LinkedIn','Never pay training/registration fee before contract','Confirm recruiter via company-domain email'];
 if(result.level==='high') return ['Do not pay or click links','Report/block sender',...base];
 if(result.level==='medium') return ['Pause, verify independently before replying',...base];
 return base;
}
