export const PATTERNS=[
{id:'fee',w:35,re:/(training|registration|processing|uniform|medical|badge)\s*(fee|charge)|pay.*(mpesa|m-pesa|till|paybill)|tuma.*(pesa|fee)|lipa/i,reason:'Asks for a fee/payment before hiring'},
{id:'whatsapp-only',w:15,re:/whatsapp only|only on whatsapp|chat.*whatsapp.*apply/i,reason:'WhatsApp-only recruiter, no verifiable channel'},
{id:'free-email',w:15,re:/@(gmail|yahoo|hotmail|outlook)\./i,reason:'Free email instead of company domain'},
{id:'urgency',w:15,re:/pay today|urgent.*today|slots? (finish|end) today|haraka|leo tu/i,reason:'Urgency pressure to act/pay today'},
{id:'fake-link',w:20,re:/bit\.ly|tinyurl|interview.*(link|zoom).*pay|click.*verify.*pay/i,reason:'Suspicious/shortened interview link'},
{id:'no-interview',w:15,re:/no interview|direct (placement|hiring)|start tomorrow.*pay/i,reason:'No real interview / direct placement promise'},
{id:'salary-bait',w:10,re:/earn (ksh|kes)?\s?[5-9]\d,?000.*(week|weekly)|easy money/i,reason:'Unrealistic salary bait'},
];
export const LEGIT=[
{id:'company-domain',w:-20,re:/@(?!gmail|yahoo|hotmail|outlook)[a-z0-9-]+\.(co\.ke|com|org|ac\.ke)\b/i,reason:'Company-domain email'},
{id:'official-portal',w:-15,re:/official (careers|portal|website)|apply (on|via) our (website|portal)/i,reason:'Official portal application'},
{id:'no-fee-warning',w:-25,re:/(never|do not|don't|hatutaki|hakuna).{0,30}(fee|pay|charge)|we do not charge/i,reason:'Explicit no-fee warning'},
{id:'verifiable',w:-10,re:/linkedin\.com\/company|verify (us|our company)/i,reason:'Verifiable company presence'},
];
