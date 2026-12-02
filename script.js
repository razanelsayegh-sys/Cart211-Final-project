//Page 3- making the image appear when the button is clicked

//Select the message that will change(variable)
let messageText = document.querySelector(".message-label");

//Select all three tracking buttons(variable)
let trackingButtons = document.querySelectorAll(".tracking-box-one, .tracking-box-two, .tracking-box-three");

//Go through each button
//using a loop to add an event listener to each button
for (let button of trackingButtons) {

    // Detect when a button is clicked
    button.addEventListener("click", function () {

        // Get the message stored inside the button
        let message = button.dataset.message;

        //find the message element inside the button
        let meassageBox = button.querySelector(".tracking-message");

        //Show or hide the message
        button.classList.toggle("active");

        // Change the text inside the information panel
        messageText.textContent = message;
    });
}




// RED CONNECTING LINES (PAGE 8)

// Store the starting and ending points of each line
const lines = [
    [100, 100, 500, 325],
    [300, 80, 500, 325],
    [750, 100, 500, 325],
    [900, 250, 500, 325],
    [850, 520, 500, 325],
    [600, 570, 500, 325],
    [250, 520, 500, 325],
    [80, 350, 500, 325],

    // Extra lines
    [100, 100, 850, 520],
    [300, 80, 250, 520],
    [750, 100, 80, 350],
    [900, 250, 250, 520],
    [600, 570, 100, 100]
];

// Find the container where the lines will appear
const lineContainer = document.querySelector(".connection-lines");

/**
 * Create a function to draw the lines
 */
function drawLines() {

    // Remove the old lines before drawing them again
    lineContainer.innerHTML = "";

    // Get the current container dimensions
    const containerWidth = lineContainer.clientWidth;
    const containerHeight = lineContainer.clientHeight;

    console.log("Container width:", containerWidth);
    console.log("Container height:", containerHeight);

    // Calculate the scaling factors
    const scaleX = containerWidth / 1000;
    const scaleY = containerHeight / 650;

    // Go through each line
    lines.forEach(function (line) {

        // Scale the original coordinates
        const x1 = line[0] * scaleX;
        const y1 = line[1] * scaleY;
        const x2 = line[2] * scaleX;
        const y2 = line[3] * scaleY;

        // Calculate the difference between the points
        const xDistance = x2 - x1;
        const yDistance = y2 - y1;

        // Calculate the length of the line
        const length = Math.sqrt(
            xDistance * xDistance + yDistance * yDistance
        );

        // Calculate the angle of the line
        const angle = Math.atan2(yDistance, xDistance) * (180 / Math.PI);

        // Create a new div
        const newLine = document.createElement("div");

        // Position and rotate the line
        newLine.style.width = length + "px";
        newLine.style.left = x1 + "px";
        newLine.style.top = y1 + "px";
        newLine.style.transform = "rotate(" + angle + "deg)";

        // Add the line's CSS class
        newLine.classList.add("red-line");

        // Put the line inside the container
        lineContainer.appendChild(newLine);

    });
}


// Draw the lines when the page loads
if (lineContainer) {

    drawLines();

    // Redraw the lines when the browser is resized
    window.addEventListener("resize", drawLines);

}

/**
 * for page 9
 */
function showPopup(box) {
    //adding the active class when clicked
    box.classList.toggle("active");
}