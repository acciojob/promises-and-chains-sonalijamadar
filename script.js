//your JS code here. If required.
const form = document.getElementById("form");
const userName = document.getElementById("name");
const userAge = document.getElementById("age");

form.addEventListener("submit" , function(e){
	e.preventDefault();

	const name = userName.value.trim();
	const age = userAge.value.trim();

	if(name === "" || age === ""){
		alert("Please enter valid details.");
		return;
	}
	const personPromise = new Promise ((resolve, reject) => {
		setTimeout(() => {
			if(Number(age) > 18){
				resolve(name);
			}
			else{
				reject(name);
			}
		}, 4000);
	});
	personPromise.then((name) => {
		alert(`Welcome, ${name}. You can vote.`);
	})
	.catch((name) => {
		alert(`Oh sorry ${name}. You aren't old enough.`)
	})	
})