const key = "expense-tracker-v1";
const el = id => document.getElementById(id);
let transactions = [];
try {
  const saved = JSON.parse(localStorage.getItem(key) || "[]");
  if (Array.isArray(saved)) transactions = saved.filter(t => t && typeof t.description === "string" && typeof t.category === "string" && Number.isSafeInteger(t.cents) && t.cents > 0 && ["income","expense"].includes(t.type));
} catch { el("message").textContent = "Saved data could not be loaded."; }
const money = cents => new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR"}).format(cents / 100);
function save() {
  try { localStorage.setItem(key, JSON.stringify(transactions)); el("message").textContent = ""; }
  catch { el("message").textContent = "Browser storage unavailable; changes are temporary."; }
}
function render() {
  const income = transactions.filter(t=>t.type==="income").reduce((sum,t)=>sum+t.cents,0);
  const expense = transactions.filter(t=>t.type==="expense").reduce((sum,t)=>sum+t.cents,0);
  el("income").textContent=money(income);
  el("expense").textContent=money(expense);
  el("balance").textContent=money(income-expense);
  const list=el("transactions");
  list.replaceChildren();
  const visible=transactions.filter(t=>el("filter").value==="all" || t.type===el("filter").value);
  if (!visible.length) { const li=document.createElement("li"); li.textContent="No transactions to display."; list.append(li); }
  visible.forEach(t=>{
    const li=document.createElement("li"), label=document.createElement("span"), amount=document.createElement("span"), remove=document.createElement("button");
    label.textContent=t.description+" · "+t.category;
    amount.textContent=(t.type==="income"?"+":"−")+money(t.cents);
    remove.textContent="Delete"; remove.type="button";
    remove.setAttribute("aria-label","Delete "+t.description);
    remove.addEventListener("click",()=>{transactions=transactions.filter(item=>item!==t);save();render();});
    li.append(label,amount,remove); list.append(li);
  });
}
el("form").addEventListener("submit",event=>{
  event.preventDefault();
  const description=el("description").value.trim(), cents=Math.round(Number(el("amount").value)*100);
  if (!description || !Number.isSafeInteger(cents) || cents<=0 || cents>10000000000) {el("message").textContent="Enter a description and a valid positive amount.";return;}
  transactions.unshift({description,cents,type:el("type").value,category:el("category").value});
  save();event.target.reset();render();
});
el("filter").addEventListener("change",render);
render();
