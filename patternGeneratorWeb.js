const generateBtn = document.getElementById("generateBtn");

generateBtn.onclick = function() {
    let myRows = document.getElementById("myRows").value;
    myRows = Number(myRows);
    let myPattern = document.getElementById("myPattern").value;
    myPattern = String(myPattern);
    let myOutput = "";

    if(myPattern === "triangle") {
        for(let rows = 1; rows <= myRows; rows++) {
            for(let col = 1; col <= rows; col++) {
                myOutput += "⁕";
            }
            myOutput += "\n";
        }
    }

    else if(myPattern === "invTriangle") {
        for(let rows = myRows; rows >= 1; rows--) {
            for(let col = 1; col <= rows; col++) {
                myOutput += "⁕";
            }
            myOutput += "\n";
        }
    }

    else if(myPattern === "pyramid") {
        for(let rows = 1; rows <= myRows; rows++) {
            for(let space = 1; space <= (myRows - rows); space++) {
                myOutput += " ";
            }
            for(let col = 1; col <= (2 * rows - 1); col++) {
                myOutput += "⁕";
            }
            myOutput += "\n";
        }
    }

    document.getElementById("myOutput").textContent = myOutput;
};