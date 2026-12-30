//Event object
document.getElementById("btn").addEventListener("click", function(e) {
    console.log(e);
});

//event.target
//<button id="btn">Click Me</button>
//<script>
document.getElementById("btn").addEventListener("click", function(e) {
    console.log(e.target);
});
//</script>


//event.key
//<input type="text" id="namebox">
//<script>
document.getElementById("namebox").addEventListener("keydown", function(e) {
    console.log("Key pressed:", e.key);
});
//</script>


//event.clientX
//<button id="btn">Click Me</button>

//<script>
document.getElementById("btn").addEventListener("click", function(e) {
    console.log("Mouse X position:", e.clientX);
});
//</script>


//event.preventDefault()
//<form id="myForm">
    //<input type="text" placeholder="Enter name">
    //<button type="submit">Submit</button>
//</input>
//</form>

//<script>
document.getElementById("myForm").addEventListener("submit", function(e) {
    e.preventDefault();

    console.log("Form submitted successfully!");
});
//</script>