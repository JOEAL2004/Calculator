const display=document.querySelector('#display');
const buttons=document.querySelectorAll('button');
const themeButtons=document.querySelectorAll('[data-theme]');
const savedTheme=localStorage.getItem('theme');
if(savedTheme){
  document.body.className=savedTheme;
}

themeButtons.forEach(buttons=>{
  buttons.addEventListener('click',()=>{
    const theme=buttons.dataset.theme;
    document.body.className=theme;
    localStorage.setItem('theme',theme);
  });
});

buttons.forEach(function(button){
  button.addEventListener('click',function(){
    const value=button.dataset.value;
    const action=button.dataset.action;
    const operators=['+','-','*','/','%'];
    const lastcharacter=display.value.slice(-1);
     if(value==='.')
    {
      const parts=display.value.split(/[+\-*/%]/);
      const currentnumber=parts[parts.length -1];
      if(currentnumber.includes(".")){
        return;
      }
    }
    if(value){
      if(operators.includes(lastcharacter) && operators.includes(value)){
        return;
      }
      else{
        display.value+=value;
      }
    }
   
    try{
      if(action==='calculate'){
        display.value=eval(display.value);
      }
      
    } catch(error){
      display.value='Error';
    }
    if(action==='clear'){
        display.value='';
      }
      if(action==='delete'){
        display.value=display.value.slice(0,-1);
      }
  });
});
const allowedKeys = [
    "0","1","2","3","4","5","6","7","8","9",
    "+","-","*","/","%","."
];
document.addEventListener('keydown',function(event){
  const key=event.key;
  if(allowedKeys.includes(key)){
    display.value+=key;
  }
  if(key==='Enter'){
    try{
      display.value=eval(display.value);
    }
    catch(error){
      display.value='Error';
    }
  }
    if(key==='Backspace'){
      display.value=display.value.slice(0,-1);
    }
  if(key==='Escape'){
    display.value='';
  }
});