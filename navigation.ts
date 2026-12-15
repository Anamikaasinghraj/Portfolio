type Entry = { title: string; target: string; keywords: string };
const entries: Entry[] = [
  { title: "Threadly AI", target: "threadly", keywords: "chat whatsapp instagram ai" },
  { title: "Housing Price Prediction", target: "housing", keywords: "house regression machine learning ml" },
  { title: "Bihar Heritage", target: "bihar", keywords: "analytics python data" },
  { title: "Education", target: "education", keywords: "college oriental institute btech csbs" },
  { title: "About & skills", target: "about", keywords: "typescript tech stack" },
  { title: "Contact", target: "contact", keywords: "linkedin github" }
];

const filters = Array.from(document.querySelectorAll<HTMLButtonElement>(".filters button"));
const cards = Array.from(document.querySelectorAll<HTMLElement>("article"));
function selectCategory(index: number): void {
  filters.forEach((button,i)=>button.setAttribute("aria-pressed", String(i===index)));
  cards.forEach((card,i)=>card.hidden = index!==0 && i+1!==index);
}
filters.forEach((button,i)=>button.onclick=()=>selectCategory(i));

const palette = document.querySelector("dialog")!;
const searchField = palette.querySelector("input")!;
const results = document.querySelector<HTMLElement>("#results")!;
let selected = 0;
let matches: Entry[] = [];
function renderResults(): void {
  results.replaceChildren();
  matches.forEach(({title,target},i)=>{
    const button = document.createElement("button");
    button.textContent = title;
    button.classList.toggle("current",i===selected);
    button.onclick = ()=>{
      palette.close();
      if(cards.some(card=>card.id===target)) selectCategory(0);
      location.hash=target;
      document.getElementById(target)?.scrollIntoView();
    };
    results.append(button);
  });
  if(!matches.length) results.textContent = "No matches. Try Python or ML.";
}
function findEntries(): void {
  selected=0;
  const query=searchField.value.toLowerCase().trim();
  matches=entries.filter(item=>(item.title+" "+item.keywords).toLowerCase().includes(query));
  renderResults();
}
function showSearch(): void {
  searchField.value="";
  findEntries();
  palette.showModal();
  searchField.focus();
}
document.querySelector<HTMLButtonElement>("#quick")!.onclick=showSearch;
document.querySelector<HTMLButtonElement>("#close")!.onclick=()=>palette.close();
searchField.oninput=findEntries;
searchField.onkeydown=(event: KeyboardEvent)=>{
  const count=matches.length;
  if(!count) return;
  if(event.key==="Enter") results.querySelectorAll("button")[selected].click();
  if(["ArrowDown","ArrowUp"].includes(event.key)){
    event.preventDefault();
    selected=(selected+(event.key==="ArrowDown"?1:-1)+count)%count;
    renderResults();
  }
};
document.addEventListener("keydown",event=>{
  if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==="k"){
    event.preventDefault();
    if(palette.open) palette.close(); else showSearch();
  }
});
