// matris number one :*********************************************************
// اخذ قيم الازرار
const input_matris = document.getElementById('input-matris-1');
const button_number_0 = document.getElementById('button-number-0');
const button_number_1 = document.getElementById('button-number-1');
const button_number_2 = document.getElementById('button-number-2');
const button_number_3 = document.getElementById('button-number-3');
const button_number_4 = document.getElementById('button-number-4');
const button_number_5 = document.getElementById('button-number-5');
const button_number_6 = document.getElementById('button-number-6');
const button_number_7 = document.getElementById('button-number-7');
const button_number_8 = document.getElementById('button-number-8');
const button_number_9 = document.getElementById('button-number-9');
const button_DOT = document.getElementById('button-.');
const button_X = document.getElementById('button-x');
const button_T = document.getElementById('button-/');
const button_M = document.getElementById('button--');
const button_A = document.getElementById('button-+');
const button_100 = document.getElementById('button-%');
const btnDelete_one = document.getElementById('button-clear');
const btnDelete = document.getElementById('button-c');
const equale = document.getElementById('button-=');
// جزء الدوال 
// دوال الاعداد
button_number_1.addEventListener('click', function() {
    input_matris.value = input_matris.value + "1";
});
button_number_2.addEventListener('click', function() {
    input_matris.value = input_matris.value + "2";
});
button_number_3.addEventListener('click', function() {
    input_matris.value = input_matris.value + "3";
});
button_number_4.addEventListener('click', function() {
    input_matris.value = input_matris.value + "4";
});
button_number_5.addEventListener('click', function() {
    input_matris.value = input_matris.value + "5";
});
button_number_6.addEventListener('click', function() {
    input_matris.value = input_matris.value + "6";
});
button_number_7.addEventListener('click', function() {
    input_matris.value = input_matris.value + "7";
});
button_number_8.addEventListener('click', function() {
    input_matris.value = input_matris.value + "8";
});
button_number_9.addEventListener('click', function() {
    input_matris.value = input_matris.value + "9";
});
button_number_0.addEventListener('click', function() {
    input_matris.value = input_matris.value + "0";
});
button_DOT.addEventListener('click', function() {
    input_matris.value = input_matris.value + ".";
});
// دوال العمليات
button_X.addEventListener('click', function() {
    let index=0;
    let item= input_matris.value;
    let item_calculater=["x","/","+","-","%"];
    while(index < item.length){
        if(item_calculater.includes(item[index])){
            equle_1();
            break;
        }
        index++;
    }
    input_matris.value = input_matris.value + "x" ;
});
button_T.addEventListener('click', function() {
    let index=0;
    let item= input_matris.value;
    let item_calculater=["x","/","+","-","%"];
    while(index < item.length){
        if(item_calculater.includes(item[index])){
            equle_1();
            break;
        }
        index++;
    }
    input_matris.value = input_matris.value + "/" ;
});
button_M.addEventListener('click', function() {
    let index=0;
    let item= input_matris.value;
    let item_calculater=["x","/","+","-","%"];
    while(index < item.length){
        if(item_calculater.includes(item[index])){
            equle_1();
            break;
        }
        index++;
    }
    input_matris.value = input_matris.value + "-" ;
});
button_A.addEventListener('click', function() {
    let index=0;
    let item= input_matris.value;
    let item_calculater=["x","/","+","-","%"];
    while(index < item.length){
        if(item_calculater.includes(item[index])){
            equle_1();
            break;
        }
        index++;
    }
    input_matris.value = input_matris.value + "+" ;
});
button_100.addEventListener('click', function() {
    let index=0;
    let item= input_matris.value;
    let item_calculater=["x","/","+","-","%"];
    while(index < item.length){
        if(item_calculater.includes(item[index])){
            equle_1();
            break;
        }
        index++;
    }
    input_matris.value = input_matris.value + "%" ;
});
//دوال الحذف
btnDelete_one.addEventListener('click', function() {
    input_matris.value = input_matris.value.slice(0, -1);
});

btnDelete.addEventListener('click', function() {
    input_matris.value =null ;
});
// دالة التساوي
// if calculer a two numbers
const menu_input = document.getElementById('menu-input');
menu_input.value = "            the is a list of saved result : \n"

function equle_1()  {
    let index = 0;
    let item= input_matris.value;
    let number_one="",number_two="";
    let process="";
    let Result=0;
    while(index < item.length){
        if(item[index]=="+" || item[index]=="-" || item[index]=="/" || item[index]=="x" || item[index]=="%")   {
            process = item[index];
        }
        else{
            if(process==""){
                number_one=number_one + item[index];
            }else{
                number_two=number_two + item[index];
            }
        }
        index=index+1;
    }
    let Number_one = +number_one;
    let Number_two = +number_two;
    if(process == "+"){
        Result = Number_one + Number_two;
        result = Result.toString();
    }
    if(process == "-"){
        Result = Number_one - Number_two;
        result = Result.toString();
    }
    if(process == "/"){
        Result = Number_one / Number_two;
        result = Result.toString();
    }
    if(process == "x"){
        Result = Number_one * Number_two;
        result = Result.toString();
    }
    if(process == "%"){
        Result = Number_one % Number_two;
        result = Result.toString();
    }
    input_matris.value = null;
    input_matris.value = result;
    
    // setTimeout(function(){
    // }, 3000);
    menu_input.value = menu_input.value + "--> " + number_one + " " + process+ " "  +  number_two + "\n" + "    = " + result + "\n" ;
};
equale.addEventListener('click', equle_1 );
// function show list of saved items 
const menuBtn = document.getElementById('menu-btn');
const myList = document.getElementById('menu-save');
// 2. الاستماع لضغطة المستخدم
menuBtn.addEventListener('click', function() {
    // تبديل كلاس show (إضافة أو حذف تلقائياً)
    myList.classList.toggle('show');
});
//function show list 
const menuDataBtnFrom = document.getElementById('btn-list-from');
const dataListFrom = document.getElementById('list-data-from');

menuDataBtnFrom.addEventListener('click', function(e) {
    dataListFrom.classList.toggle('show-list-from');
    e.stopPropagation();
});
window.addEventListener('click',function(e){
    if(dataListFrom.classList.contains('show-list-from')&&!dataListFrom.contains(e.target)){

        dataListFrom.classList.remove('show-list-from');
    }

});
const menuDataBtnTo = document.getElementById('btn-list-to');
const dataListTo = document.getElementById('list-data-to');

menuDataBtnTo.addEventListener('click', function(e) {
    dataListTo.classList.toggle('show-list-to');
    e.stopPropagation();
});
window.addEventListener('click',function(e){
    if(dataListTo.classList.contains('show-list-to')&&!dataListTo.contains(e.target)){

        dataListTo.classList.remove('show-list-to');
    }

});

// matris number two :*********************************************************
// take the data of buttons
const input_one_from = document.getElementById('input-from-2');
const input_one_to = document.getElementById('input-to-2');
const b_number_00 = document.getElementById('button-number-from-00');
const b_number_0 = document.getElementById('button-number-from-0');
const b_number_1 = document.getElementById('button-number-from-1');
const b_number_2 = document.getElementById('button-number-from-2');
const b_number_3 = document.getElementById('button-number-from-3');
const b_number_4 = document.getElementById('button-number-from-4');
const b_number_5 = document.getElementById('button-number-from-5');
const b_number_6 = document.getElementById('button-number-from-6');
const b_number_7 = document.getElementById('button-number-from-7');
const b_number_8 = document.getElementById('button-number-from-8');
const b_number_9 = document.getElementById('button-number-from-9');
const button_DOT_two = document.getElementById('button-from-.');
const btnDelete_two = document.getElementById('button-from-c');
const btnDelete_one_two = document.getElementById('button-from-clear');
// delete function
btnDelete_two.addEventListener('click',function(){
    input_one_from.value = null ;
    input_one_to.value = null ;
    // transfrom();
});
btnDelete_one_two.addEventListener('click',function(){
    input_one_from.value = input_one_from.value.slice(0, -1);
    transfrom();
});
// number function
b_number_00.addEventListener('click' , function() {
    if(input_one_from.value != ""){
        input_one_from.value = input_one_from.value + "00";
        transfrom();
    }
});
b_number_0.addEventListener('click' , function() {
    if(input_one_from.value != ""){
        input_one_from.value = input_one_from.value + "0";
        transfrom();
    }
});
b_number_1.addEventListener('click' , function() {
        input_one_from.value = input_one_from.value + "1";
        transfrom();
});
b_number_2.addEventListener('click' , function() {
        input_one_from.value = input_one_from.value + "2";
        transfrom();
});
b_number_3.addEventListener('click' , function() {
        input_one_from.value = input_one_from.value + "3";
        transfrom();
});
b_number_4.addEventListener('click' , function() {
        input_one_from.value = input_one_from.value + "4";
        transfrom();
});
b_number_5.addEventListener('click' , function() {
        input_one_from.value = input_one_from.value + "5";
        transfrom();
});
b_number_6.addEventListener('click' , function() {
        input_one_from.value = input_one_from.value + "6";
        transfrom();
});
b_number_7.addEventListener('click' , function() {
        input_one_from.value = input_one_from.value + "7";
        transfrom();
});
b_number_8.addEventListener('click' , function() {
        input_one_from.value = input_one_from.value + "8";
        transfrom();
});
b_number_9.addEventListener('click' , function() {
        input_one_from.value = input_one_from.value + "9";
        transfrom();
});
// transfrom function
const data_from = document.getElementById('list-data-from');
const data_to = document.getElementById('list-data-to');
let type_from="";
data_from.addEventListener('click',function(e){
    if(e.target.tagName === 'LI'){
        type_from = e.target.innerText;
    }
});
let type_to ="";
data_to.addEventListener('click',function(e){
    if(e.target.tagName === 'LI'){
        type_to = e.target.innerText;
    }
});
function transfrom(){
    if(type_from=="km" && type_to =="km"){//**************
        input_one_to.value=input_one_from.value;
    }else if(type_from=="km" && type_to =="m"){
        input_one_to.value=(+input_one_from.value*1000).toString();   
    }else if(type_from=="km" && type_to =="dm"){
        input_one_to.value=(+input_one_from.value*10000).toString();   
    }else if(type_from=="km" && type_to =="cm"){
        input_one_to.value=(+input_one_from.value*100000).toString();   
    }else if(type_from=="km" && type_to =="mm"){
        input_one_to.value=(+input_one_from.value*1000000).toString();   
    }else if(type_from=="m" && type_to =="km"){
        input_one_to.value=(+input_one_from.value/1000).toString();   
    }else if(type_from=="m" && type_to =="m"){//**************
        input_one_to.value=input_one_from.value;   
    }else if(type_from=="m" && type_to =="dm"){
        input_one_to.value=(+input_one_from.value*10).toString();   
    }else if(type_from=="m" && type_to =="cm"){
        input_one_to.value=(+input_one_from.value*100).toString();   
    }else if(type_from=="m" && type_to =="mm"){
        input_one_to.value=(+input_one_from.value*1000).toString();   
    }else if(type_from=="dm" && type_to =="km"){
        input_one_to.value=(+input_one_from.value/10000).toString();   
    }else if(type_from=="dm" && type_to =="m"){
        input_one_to.value=(+input_one_from.value/10).toString();   
    }else if(type_from=="dm" && type_to =="dm"){//**************
        input_one_to.value=input_one_from.value;   
    }else if(type_from=="dm" && type_to =="cm"){
        input_one_to.value=(+input_one_from.value*10).toString();   
    }else if(type_from=="dm" && type_to =="mm"){
        input_one_to.value=(+input_one_from.value*100).toString();   
    }else if(type_from=="cm" && type_to =="km"){
        input_one_to.value=(+input_one_from.value/100000).toString();   
    }else if(type_from=="cm" && type_to =="m"){
        input_one_to.value=(+input_one_from.value/100).toString();   
    }else if(type_from=="cm" && type_to =="dm"){
        input_one_to.value=(+input_one_from.value/10).toString();   
    }else if(type_from=="cm" && type_to =="cm"){//**************
        input_one_to.value=input_one_from.value;   
    }else if(type_from=="cm" && type_to =="mm"){
        input_one_to.value=(+input_one_from.value*10).toString();   
    }else if(type_from=="mm" && type_to =="km"){
        input_one_to.value=(+input_one_from.value/1000000).toString();   
    }else if(type_from=="mm" && type_to =="m"){
        input_one_to.value=(+input_one_from.value/1000).toString();   
    }else if(type_from=="mm" && type_to =="dm"){
        input_one_to.value=(+input_one_from.value/100).toString();   
    }else if(type_from=="mm" && type_to =="cm"){
        input_one_to.value=(+input_one_from.value/10).toString();   
    }else if(type_from=="mm" && type_to =="mm"){//**************
        input_one_to.value=input_one_from.value;   
    }
};


//show button 
const btnM_1=document.getElementById('M-1');
const btnM_2=document.getElementById('M-2');
const btnM_3=document.getElementById('M-3');
const btnM_4=document.getElementById('M-4');
const list_calculter=document.getElementById('menu-btn');

btnM_1.addEventListener('click',function(){
    setTimeout(function(){
        list_calculter.classList.add('show-btn');
    }, 1000);
});
btnM_2.addEventListener('click',function(){
    list_calculter.classList.remove('show-btn');
});
btnM_3.addEventListener('click',function(){
    list_calculter.classList.remove('show-btn');
});
btnM_4.addEventListener('click',function(){
    list_calculter.classList.remove('show-btn');
});

