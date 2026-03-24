function toClassify(){
    let kilowatt = document.getElementById("kilowatt").value;
    if (kilowatt>=500) {window.alert("Heavy electricity users")}
    else if (kilowatt>=300){window.alert("Higher electrcity user")}
    else if (kilowatt>=200){window.alert("Typical electricity user")}
    else if (kilowatt>=100){window.alert("Normal residential rate")}
    else {window.alert("Discounted electrcity rates")};
}