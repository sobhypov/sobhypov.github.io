/* Admin-only read-only estimates. No persistent tokens and no writes to the ledger. */
(function(){
'use strict';
const pub='pub-8107419609769991',domain='grinta-pro-player.web.app',app='ca-app-'+pub+'~7022078926';
function dates(month,now=new Date()){
 if(!/^20\d\d-(0[1-9]|1[0-2])$/.test(month)||month>now.toISOString().slice(0,7))throw Error('month');
 const [year,m]=month.split('-').map(Number);
 const day=Math.min(new Date(Date.UTC(year,m,0)).getUTCDate(),month===now.toISOString().slice(0,7)?now.getUTCDate():31);
 return {startDate:{year,month:m,day:1},endDate:{year,month:m,day}};
}
function number(input){
 if(!['number','string'].includes(typeof input)||!String(input).trim()||!Number.isFinite(Number(input)))throw Error('amount');
 return Number(input);
}
function adsense(data){
 const rows=data.rows||[];
 if(data.warnings?.length||!Array.isArray(rows)||rows.length>1||Number(data.totalMatchedRows||0)>rows.length)throw Error('partial');
 const i=data.headers?.findIndex(h=>h.name==='ESTIMATED_EARNINGS'&&h.currencyCode==='USD');
 const d=data.headers?.findIndex(h=>h.name==='DOMAIN_NAME');
 if(!(i>=0&&d>=0))throw Error('format');
 if(!rows.length)return null;
 if(rows[0].cells[d].value!==domain)throw Error('site');
 return number(rows[0].cells[i].value);
}
function admob(data){
 if(!Array.isArray(data)||data[0]?.header?.localizationSettings?.currencyCode!=='USD')throw Error('currency');
 const footer=data[data.length-1]?.footer,rows=data.filter(x=>x.row);
 if(!footer||footer.warnings?.length||data.some(x=>x.error)||rows.length>1||Number(footer.matchingRowCount||0)>rows.length)throw Error('partial');
 if(!rows.length)return null;
 if(rows[0].row.dimensionValues.APP.value!==app)throw Error('app');
 return number(rows[0].row.metricValues.ESTIMATED_EARNINGS.microsValue)/1000000;
}
async function estimate(source,month,accessToken){
 if(!accessToken||!['adsense','admob'].includes(source))throw Error('authorization');
 const range=dates(month),opt={headers:{Authorization:'Bearer '+accessToken},cache:'no-store',credentials:'omit',redirect:'error',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(15000)};
 let url;
 if(source==='adsense'){
  const p=new URLSearchParams({dateRange:'CUSTOM',currencyCode:'USD',metrics:'ESTIMATED_EARNINGS',dimensions:'DOMAIN_NAME',filters:'DOMAIN_NAME=='+domain});
  for(const [name,date] of Object.entries(range))for(const [k,v] of Object.entries(date))p.set(name+'.'+k,v);
  url='https://adsense.googleapis.com/v2/accounts/'+pub+'/reports:generate?'+p;
 }else{
  url='https://admob.googleapis.com/v1/accounts/'+pub+'/networkReport:generate';
  opt.method='POST';opt.headers['Content-Type']='application/json';
  opt.body=JSON.stringify({reportSpec:{dateRange:range,dimensions:['APP'],metrics:['ESTIMATED_EARNINGS'],dimensionFilters:[{dimension:'APP',matchesAny:{values:[app]}}],localizationSettings:{currencyCode:'USD'}}});
 }
 const res=await fetch(url,opt);
 if(!res.ok)throw Error('report-'+res.status);
 return (source==='adsense'?adsense:admob)(await res.json());
}
if(typeof module==='object')module.exports={dates,adsense,admob,estimate};
else window.GrintaEstimates=Object.freeze({estimate});
})();
