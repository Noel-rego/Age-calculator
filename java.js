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
        return(year)
        showYear.innerText="month";
    }
    else{
        let year=(currentYear-birthYear)-1;
        return(year);
        showYear.innerText="year";
    }  
}
const calcMonth=(birthYear,birthMonth,birthDay)=>{
    if(birthMonth<=currentMonth){
        if(birthDay<currentDay){
            let month=(currentMonth-birthMonth)-1;
            return(month);
            showMonth.innerText="month"
        }
        else{
            let month=currentMonth-birthMonth;
            return(month);
            showMonth.innerText="month"
        }
    }
    else{
        if(birthDay>currentDay){
            let month=(12-birthMonth)+(currentMonth);
            return(month);
            showMonth.innerText="month"
        }
        else{
            let month=((12-birthMonth)+(currentMonth))-1;
            return(month);
            showMonth.innerText="month";
        }

    } 
}
const calcDay=(birthYear,birthMonth,birthDay)=>{

    if(birthDay>currentDay){
        let daysInPreviousMonth = new Date(currentYear, currentMonth - 1, 0).getDate();
        let day=(currentDay+daysInPreviousMonth)-birthDay;
        return(day);
        showDay.innerText="day";
    }
    else{
        let day=currentDay-birthDay;
        return(day);
        showDay.innerText="day";
    }
}
const showAge=()=>{
    let birthYear=Number(yearInput.value);
    let birthMonth=Number(monthInput.value);
    let birthDay=Number(dayInput.value);

    console.log(calcYear(birthYear,birthMonth,birthDay),calcMonth(birthYear,birthMonth,birthDay),calcDay(birthYear,birthMonth,birthDay));

}
done.addEventListener("click",showAge)








