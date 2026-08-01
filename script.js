const temp = document.getElementById("tempInput");
let opt = document.getElementById("scaleSelect");
const result = document.getElementById("result");
function convert(){
    if(opt.value === "c-to-f"){
        let f;
        let c=temp.value;
        f=(c*1.8)+32;
        result.textContent=`Temperature is ${f.toFixed(1)}\u00b0F`;
    }
    else if(opt.value === "f-to-c"){
        let c;
        let f=temp.value;
        c=(f-32)/1.8;
        result.textContent=`Temperature is ${c.toFixed(1)}\u00b0C`;
    }
    else {
        result.textContent=`Select a conversion`;
    }
}
function swap(){
    if(opt.value === "c-to-f"){
        opt.value = "f-to-c";
        convert();
    }
    else {
        opt.value = "c-to-f";
        convert();
    }
}
function iclear(){
    result.textContent=`-`;
    temp.value=`e.g. 100`;
    temp.focus();
    opt.value = "c-to-f";
}