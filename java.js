let currentYear=2026;
let currentMonth=8;
let currentDay=14;

const yearInput=document.querySelector("#Year-Input");
const monthInput=document.querySelector("#Month-Input");
const dayInput=document.querySelector("#Day-Input");
const done=document.querySelector("#done");
const showYear=document.querySelector("#yearResult");
const showMonth=document.querySelector("#monthResult")
const showDay=document.querySelector("#dayResult")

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
        if(birthDay<currentDay){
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
const showAge=()=>{
    let birthYear=Number(yearInput.value);
    let birthMonth=Number(monthInput.value);
    let birthDay=Number(dayInput.value);

    console.log(`You are ${ calcYear(birthYear,birthMonth,birthDay)} years, ${calcMonth(birthYear,birthMonth,birthDay)} months and ${calcDay(birthYear,birthMonth,birthDay)} days old.`);

}
done.addEventListener("click",showAge);








