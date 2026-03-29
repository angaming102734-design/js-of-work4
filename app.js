//  whereWeAt = window.location.href ='https://wccftech.com/wp-content/uploads/2014/10/JavaScript.pdf';
// console.log(whereWeAt);


// function white() {
//      white=window.location.href ='https://youtu.be/s4TLodWFzDs' ;
// }
 function validateZIP() {
 var valueEntered = document.getElementById("zip").value;
 var numChars = valueEntered.length;
 if (numChars < 5) {
 alert("Please enter a 5-digit code.");
 return false;
 }
 for (var i = 0; i <= 4; i++) {
 var thisChar = parseInt(valueEntered[i]);
 if (isNaN(thisChar)) {
 alert("Please enter only numbers.");
 return false;
}
}
}
;

// console.log(validateZIP);
