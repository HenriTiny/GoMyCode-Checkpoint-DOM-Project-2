document.addEventListener("DOMContentLoaded", () => {
	const colorBox = document.getElementById("color-box");
	const changeColorBtn = document.getElementById("change-color-btn");

	// Function to generate a random hex color
	function getRandomColor() {
		// hexadecimal color letters
		const letters = "0123456789ABCDEF";
		let color = "#";
		//get 6 random letters from letters
		for (let i = 0; i < 6; i++) {
			//add a random letter to color
			color += letters[Math.floor(Math.random() * 16)];
		}
		return color;
	}

	// When button is clicked, change the box color
	changeColorBtn.addEventListener("click", () => {
		//get new hexadecimal color
		const newColor = getRandomColor();
		//update colorBox background with new hexadecimal color
		colorBox.style.backgroundColor = newColor;
	});
});
