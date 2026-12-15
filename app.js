// Add your public details here. Leave blank to hide a link.
const profile = { email: "", linkedin: "https://www.linkedin.com/in/anamika-singh-raj-415bb1295/", resume: "" };
const get = id => document.getElementById(id);
for (const [label, url] of Object.entries({
  Email: profile.email && "mailto:" + profile.email,
  LinkedIn: profile.linkedin,
  "Résumé": profile.resume
})) {
  if (!url) continue;
  const a = document.createElement("a");
  a.href = url;
  a.textContent = label + " ↗";
  get("links").append(a);
}

const body = document.body;
try { body.classList.toggle("dark",localStorage.theme === "dark"); } catch {}
get("theme").onclick = () => {
  const dark = body.classList.toggle("dark");
  try { localStorage.theme = dark ? "dark" : "light"; } catch {}
  draw();
};

const models=[
 ['Linear Regression','A straight-line baseline for predicting price.'],
 ['Ridge','Shrinks coefficients to reduce sensitivity to noisy inputs.'],
 ['Lasso','Can drop features by shrinking their coefficients to zero.'],
 ['Random Forest','Averages predictions from many decision trees.'],
 ['Histogram Gradient Boosting','Groups values into bins and adds trees to improve earlier predictions.']
];
let index=0;
get('next').onclick=()=>{
 index=(index+1)%models.length;
 [get('model').textContent,get('note').textContent]=models[index];
};
const sites=[["Chhath Puja", "Festival", 1000000], ["Sonepur Mela", "Festival", 600000], ["Mahabodhi Temple", "Temple", 500000], ["Takht Sri Patna Sahib", "Gurudwara", 400000], ["Bihar Museum", "Museum", 300000], ["Nalanda University", "Ruins", 250000], ["Golghar", "Granary", 220000], ["Patna Museum", "Museum", 200000], ["Ashoka Pillar", "Pillar", 180000], ["Kesariya Stupa", "Stupa", 150000], ["Sher Shah Suri Tomb", "Tomb", 120000], ["Jal Mandir", "Temple", 120000], ["Vikramshila University", "Ruins", 100000], ["Padri Ki Haveli", "Church", 100000], ["Maner Sharif", "Dargah", 90000], ["Munger Fort", "Fort", 90000], ["Rajgir Hot Springs", "Natural", 90000], ["Janki Temple", "Temple", 85000], ["Rajgir Mahotsav", "Festival", 80000], ["Agam Kuan", "Well", 80000], ["Surya Mandir", "Temple", 80000], ["Srikrishna Science Centre", "Museum", 80000], ["Barabar Caves", "Caves", 75000], ["Rohtasgarh Fort", "Fort", 70000], ["Rajmahal Hills", "Natural", 70000], ["Ramchaura Mandir", "Temple", 65000], ["Ghora Katora Lake", "Natural", 60000], ["Navlakha Palace", "Palace", 60000], ["Shivala Ghat", "Ghat", 60000], ["Kanwar Lake Bird Sanctuary", "Sanctuary", 55000], ["Madhubani Art", "Art", 50000], ["Shershah Suri Masjid", "Mosque", 50000], ["Kumhrar", "Archaeological", 50000], ["Udayagiri Caves", "Caves", 50000], ["Indosan Nippon Japanese Temple", "Temple", 50000], ["Nepali Mandir", "Temple", 45000], ["Sasaram Jama Masjid", "Mosque", 40000], ["Telhara University", "Ruins", 40000], ["Phulwari Sharif", "Dargah", 40000], ["Pretshila Hill", "Natural", 35000], ["Karpoori Thakur Memorial Museum", "Museum", 30000], ["Dharmsala of Sher Shah", "Tomb", 30000], ["Hieun Tsang Memorial Hall", "Museum", 30000], ["Buxar Fort", "Fort", 30000], ["Chandrahari Museum", "Museum", 25000], ["Shitalnath Jain Mandir", "Temple", 25000], ["Tomb of Malik Ibrahim Bayu", "Tomb", 20000], ["Maharajadhiraj Lakshmishwar Singh Museum", "Museum", 20000], ["Kurkihar Buddhist Site", "Ruins", 15000]];
const category=get('category');
for(const type of ['All sites',...new Set(sites.map(row=>row[1]))]) category.add(new Option(type,type));
function chart(){
 const rows=sites.filter(row=>!category.selectedIndex || row[1]===category.value).slice(0,3);
 get('bars').replaceChildren();
 for(const [site,type,count] of rows){
   const line=document.createElement('div');
   line.textContent=site+' · '+count.toLocaleString('en-IN');
   const bar=document.createElement('div');
   bar.style.width=count/rows[0][2]*100+'%';
   line.append(bar);
   get('bars').append(line);
 }
}
category.onchange=chart;
chart();
// Draw a trefoil from depth-sorted cross sections of a fluted tube.
const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
const {sin,cos,PI} = Math;
let angle = .32;
function point(t) {
  const x = sin(t)+2*sin(2*t), y = cos(t)-2*cos(2*t), z = -sin(3*t);
  const u = x*cos(angle)-z*sin(angle);
  return [u*.89-y*.456, u*.456+y*.89, x*sin(angle)+z*cos(angle)];
}
function draw(){
  ctx.clearRect(0,0,1100,1100);
  const rings = [];
  for(let n=0;n<840;n++){
    const t = n*PI/420;
    const [x,y,z] = point(t);
    const [a,b,c] = point(t+.001);
    rings.push({x,y,z,rot:Math.atan2(b-y,a-x),tilt:Math.abs(c-z)/Math.hypot(a-x,b-y,c-z),t});
  }
  rings.sort((a,b)=>a.z-b.z);
  const light = body.classList.contains("dark") ? 12 : 0;
  for(const {x,y,z,rot,tilt,t} of rings){
    ctx.save();
    ctx.translate(550+137*x,535+137*y);
    ctx.rotate(rot);
    const radius = 96+16*cos(6*t);
    ctx.scale(1, radius);
    const g=ctx.createLinearGradient(0,-1,0,1);
    const l=27+light+8*z+5*cos(rot);
    for(const [stop,v] of [[0,6],[.16,-10],[.48,0],[.77,17],[1,-8]])
      g.addColorStop(stop,'hsl(345,74%,'+(l+v)+'%)');
    ctx.beginPath();
    ctx.ellipse(0,0,Math.max(6,tilt*radius),1,0,0,PI*2);
    ctx.fillStyle=g;
    ctx.fill();
    ctx.restore();
    ctx.beginPath();
    ctx.ellipse(550+137*x,535+137*y,Math.max(6,tilt*radius),radius,rot,0,PI*2);
    ctx.strokeStyle="rgba(255,207,195,.44)";
    ctx.lineWidth=1.1;
    ctx.stroke();
  }
}
draw();
let start;
canvas.onpointerdown = e => {start=e.clientX;canvas.setPointerCapture(e.pointerId)};
canvas.onpointermove = e => {
  if(start===undefined) return;
  angle += (e.clientX-start)*.012;
  start=e.clientX;
  draw();
};
canvas.onlostpointercapture = () => start=undefined;
get("rotate").onclick = () => {angle+=PI/5;draw()};
