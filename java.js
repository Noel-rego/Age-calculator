let currentYear=2026;
let currentMonth=8;
let currentDay=14;

const yearInput=document.querySelector("#Year-Input");
const monthInput=document.querySelector("#Month-Input");
const dayInput=document.querySelector("#Day-Input");

const done=document.querySelector("#done");

const showYear=document.querySelector("#yearResult");
const showMonth=document.querySelector("#monthResult");
const showDay=document.querySelector("#dayResult");

const errorYear=document.querySelector("#yearError");
const errorMonth=document.querySelector("#monthError");
const errorDay=document.querySelector("#dayError");

const labelYear = document.querySelector("#labelYear");
const labelMonth = document.querySelector("#labelMonth");
const labelDay = document.querySelector("#labelDay");
const header1 = document.querySelector("#header1");
const header2 = document.querySelector("#header2");
const header3 = document.querySelector("#header3");

const calcYear=(birthYear,birthMonth,birthDay)=>{
    if(birthMonth < currentMonth || (birthMonth === currentMonth && birthDay <= currentDay)){
        let year=currentYear-birthYear;
        showYear.innerText=year;
        return(year);   
    }
    else{
        let year=(currentYear-birthYear)-1;
        showYear.innerText=year;
        return(year);  
    }  
}
const calcMonth=(birthYear,birthMonth,birthDay)=>{
    if(birthMonth<=currentMonth){
        if(birthDay<=currentDay){
            let month=(currentMonth-birthMonth);
            showMonth.innerText=month;
            return(month);
        }
        else{
            let month=(currentMonth-birthMonth)-1;
            showMonth.innerText=month;
            return(month);
        }
    }
    else{
        if(birthDay<currentDay){
            let month=(12-birthMonth)+(currentMonth);
            showMonth.innerText=month;
            return(month); 
        }
        else{
            let month=((12-birthMonth)+currentMonth)-1;
            showMonth.innerText=month;
            return(month);
        }
    } 
}
const calcDay=(birthYear,birthMonth,birthDay)=>{

    if(birthDay>currentDay){
        let daysInPreviousMonth = new Date(currentYear, currentMonth - 1, 0).getDate();
        let day=(currentDay+daysInPreviousMonth)-birthDay;
        showDay.innerText=day;
        return(day); 
    }
    else{
        let day=currentDay-birthDay;
        showDay.innerText=day;
        return(day);
    }
}
const getDaysInMonth = (birthYear,birthMonth) => {
    return new Date(birthYear, birthMonth, 0).getDate();
};
const errorColorChanging=()=>{
       labelYear.style.color="red";
       labelMonth.style.color="red";
       labelDay.style.color="red";
       header1.style.border="0.5px solid red";
       header2.style.border="0.5px solid red";
       header3.style.border="0.5px solid red";
       yearInput.style.border="0.5px solid red";
       monthInput.style.border="0.5px solid red";
       dayInput.style.border="0.5px solid red";
}
const errorResetting=()=>{
       labelYear.style.color="";
       labelMonth.style.color="";
       labelDay.style.color="";
       header1.style.border="";
       header2.style.border="";
       header3.style.border="";
       yearInput.style.border="";
       monthInput.style.border="";
       dayInput.style.border="";
}

const showAge=()=>{
    let birthYear=Number(yearInput.value);
    let birthMonth=Number(monthInput.value);
    let birthDay=Number(dayInput.value);

    if(birthYear===0 || birthMonth===0 || birthDay===0 ){
       errorYear.innerText="Must be a valid year.";
       errorMonth.innerText="Must be a valid month.";
       errorDay.innerText="Must be a valid day.";
       errorColorChanging();
    }
    else if(birthDay<=0 || birthDay>31){
       errorDay.innerText="Must be a valid day.Cannot be over 31st";
       errorColorChanging();
    }
    else if(birthMonth<=0 || birthMonth>12){
       errorMonth.innerText="Must be a valid Month.Cannot be over 12";
       errorColorChanging();
    }
    else if(birthDay > getDaysInMonth(birthYear, birthMonth)){
       errorDay.innerText="Must be a valid day.";
       errorColorChanging();
    }
    else{
        errorResetting();
        errorYear.innerText="";
        errorMonth.innerText="";
        errorDay.innerText="";
        console.log(`You are ${ calcYear(birthYear,birthMonth,birthDay)} years, ${calcMonth(birthYear,birthMonth,birthDay)} months and ${calcDay(birthYear,birthMonth,birthDay)} days old.`);
    }
}
done.addEventListener("click",showAge);








