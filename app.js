const BASE_URL =
"https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

// for (currCode in countryList){
//     console.log(currCode,countryList[currCode]);
    
// }
const dropdown=document.querySelectorAll(".dropdown select");
const btn=document.querySelector("form button");
const fromCurr=document.querySelector(".from select");
const toCurr=document.querySelector(".to select");
const msg=document.querySelector(".msg");

for (let select of dropdown){
    for (currCode in countryList){
        let newOption=document.createElement("option");
        newOption.innerText=currCode;
        newOption.value=currCode;
       
        
        if (select.name==="From" && currCode==="USD"){
            newOption.selected=true;
        } 
        else if (select.name==="To" && currCode==="INR"){
            newOption.selected=true;
        }
         select.append(newOption);
}
   select.addEventListener("change",(evt)=>{
       updateFlag(evt.target);
   })
}

const updateFlag=(element)=>{  //evt target is select
  let currCode=element.value;
  let countryCode=countryList[currCode];
  let newsrc=`https://flagsapi.com/${countryCode}/flat/64.png`;
  let img=element.parentElement.querySelector("img");
  img.src=newsrc;
}

const updateExcahnge=async()=>{
    let amount=document.querySelector(".amount input");
    let amtVal=amount.value;
   if (amtVal=="" ||amtVal<1){
    amtVal=1; 
    amount.value="1";
   }
   const base = fromCurr.value.toLowerCase();
   const target = toCurr.value.toLowerCase();

   const URL=`${BASE_URL}/${base}.json`;
   try {
    let response=await fetch(URL);
   let data=await response.json();

   let rate=data[base][target];
   let finalAmt=rate*amtVal;
   msg.innerText=finalAmt;
   msg.style.border="solid black";
    
   } catch (error) {
    console.log(error);
   }
    
}

btn.addEventListener("click",(evt)=>{
 evt.preventDefault();
 updateExcahnge();
})