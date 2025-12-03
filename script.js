
		function find(){
			event.preventDefault();
			let num = document.getElementById("num");
			let msg = document.getElementById("msg");
			
			if(num.value === "") {
				alert("Please enter Integer!");
				msg.innerHTML = "";
				num.focus();
				return;
			}
				
			let n = parseInt(num.value);
			if( n%2 === 0) {
				msg.innerHTML = "Even";
			}
			else {
				msg.innerHTML = "Odd";
			}
		}
