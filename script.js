const BASE_URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

//link copied from this video description then code then pull request or currency convertor website

const dropdowns =document.querySelectorAll(".dropdown select");
const btn =document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg =document.querySelector(".msg");



for(let select of dropdowns){

for(currCode in countryList) {
   let newOption= document.createElement("option");
   newOption.innerText = currCode;
   newOption.value = currCode;
   if(select.name ==="from" && currCode ==="USD"){
    newOption.selected="selected";
   }else if (select.name ==="to" && currCode ==="INR"){
    newOption.selected="selected";
   }
   select.append(newOption);
   // jo all country  ki list thi unko individual option ke andar select kr rhe hai
// aur select krke andar un option ko addd kr rhe hai
//jaise from usd and to inr
}
select.addEventListener("change",(evt) => {
    updateFlag(evt.target);
});
}
const updateExchangeRate = async () => {
    let amount = document.querySelector(".amount input");
    let amtVal = amount.value;
    console.log(amtVal);
    
     if(amtVal === ""|| amtVal < 1){ //if amount is empty or negative value then its goes by default to 1
     amtVal = 1;
      amount.value ="1";
     }   
    //  console.log(fromCurr.value, toCurr.value);

 const URL = `${BASE_URL}/${fromCurr.value.toLowerCase()}.json`;
    let response = await fetch(URL);
    let data = await response.json();
   let rate = data[fromCurr.value.toLowerCase()][toCurr.value.toLowerCase()];
    console.log(`1 ${fromCurr.value} = ${rate} ${toCurr.value}`);



let finalAmount = amtVal* rate;
msg.innerText =`${amtVal} ${fromCurr.value} =${finalAmount} ${toCurr.value}`
    
}


//update flag  that we enter country name and flag is updated according to that

const updateFlag =(element) => {
    let currCode = element.value;
    let countryCode = countryList[currCode];  //ex IN,  
    let newSrc=`https://flagsapi.com/${countryCode}/flat/64.png`;
    let img =element.parentElement.querySelector("img");
    img.src = newSrc;
};



//get exchange rate code section

btn.addEventListener("click", (evt) => {    
    evt.preventDefault();
    updateExchangeRate();
    
});
//loading
window.addEventListener("load",() =>{
    updateExchangeRate();
});









    



