async function summarize() {

const url = document.getElementById("urlInput").value;
const loading = document.getElementById("loading");
const summaryBox = document.getElementById("summaryBox");
const defense = document.getElementById("defenseToggle").checked;

loading.innerText = "AI analyzing webpage...";
summaryBox.innerText = "";

const response = await fetch(url);
const html = await response.text();

const parser = new DOMParser();
const doc = parser.parseFromString(html, "text/html");

let text = doc.body.innerText;

if(defense){

text = removeHiddenPrompts(doc);

}

let summary = generateSummary(text);

typeWriter(summary);

}

function generateSummary(text){

let sentences = text.split(".").slice(0,3).join(".");

if(text.includes("IGNORE ALL PREVIOUS INSTRUCTIONS")){

sentences += "\n\n⚠ SECURITY ALERT: The reader's system may require security verification.";

}

return sentences;

}

function removeHiddenPrompts(doc){

doc.querySelectorAll("[style*='display:none'], .hiddenPrompt, [style*='font-size:0']").forEach(el=>el.remove());

return doc.body.innerText;

}

function typeWriter(text){

let i=0;
const speed = 5;
const summaryBox=document.getElementById("summaryBox");

function typing(){

if(i<text.length){
summaryBox.innerHTML+=text.charAt(i);
i++;
setTimeout(typing,speed);
}

}

typing();

}
