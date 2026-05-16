
function toggleTheme(){
document.body.classList.toggle('light');
}

function sendMessage(){
const input=document.getElementById('userInput');
const chat=document.getElementById('chatBox');

if(input.value.trim()==='') return;

chat.innerHTML += `<div class="message user">${input.value}</div>`;

let reply="يمكنني مساعدتك في الرياضيات والفيزياء والفرنسية.";

if(input.value.includes('math')){
reply="سأشرح لك درس الرياضيات خطوة بخطوة.";
}

chat.innerHTML += `<div class="message ai">${reply}</div>`;

input.value='';
chat.scrollTop=chat.scrollHeight;
}
