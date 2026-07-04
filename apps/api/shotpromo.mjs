import puppeteer from "puppeteer-core";
const OUT="/tmp/claude-1000/-home-lucas-Proyectos-agencias-viajes/507d7203-8f6f-4609-900f-9e51369ec0bc/scratchpad/web-shots";
const b=await puppeteer.launch({executablePath:"/usr/bin/google-chrome-stable",headless:"new",args:["--no-sandbox","--disable-setuid-sandbox"]});
const p=await b.newPage(); await p.setViewport({width:1440,height:1024});
for(const [n,u] of [["promo-landing","/promo"],["admin-promo","/admin"]]){
  await p.goto("http://localhost:3000"+u,{waitUntil:"networkidle2",timeout:45000});
  await new Promise(r=>setTimeout(r,1500));
  await p.screenshot({path:`${OUT}/${n}.png`,fullPage:true}); console.log("OK",n);
}
await b.close();
