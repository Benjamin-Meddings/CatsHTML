/*
//Shake buttuon
//Jump
//throw
rotate (spin)
change cat
shrink cat
grow cat

*rare case img not found cat ran away

cut cat (after 20 button presses)
*/

const cat_pics = [
    "cat.jpg",
    "cat1.png"
];


console.log("Hello?")
/*Below connect the buttons to the code and the cat img */
const Shake_Button = document.querySelector(".Shake-Button");

const Jump_Button = document.querySelector(".Jump-Button");

const Fetch_Button = document.querySelector(".Fetch-Button");

const Cat_Swap_Button = document.querySelector(".Cat-Swap-Button");

const Grow_Button = document.querySelector(".Grow-Button");


const Shrink_Button = document.querySelector(".Shrink-Button");

const Cat_Pic = document.querySelector(".cat-Pic")

let buttonCount = 0;


let Cat_Current_Size = Cat_Pic.offsetWidth; 

/*
*Setting up wrapper objects so that the buttons work everytime no matter the call order
* KEY
* JW = jump wrapper, SW = shake-wrapper, FW = fetch-wrapper
*/
const JW = document.querySelector(".jump-wrapper");
const SW = document.querySelector(".shake-wrapper");
const FW = document.querySelector(".fetch-wrapper");






Grow_Button.addEventListener("click",() =>{
    Cat_Current_Size = Cat_Current_Size + 50;
    
    Cat_Pic.style.width = Cat_Current_Size + "px";
    Cat_Pic.style.height = Cat_Current_Size + "px";


});

Shrink_Button.addEventListener("click",() =>{
    Cat_Current_Size = Cat_Current_Size - 50;
    
    Cat_Pic.style.width = Cat_Current_Size + "px";
    Cat_Pic.style.height = Cat_Current_Size + "px";


});



/* 
*All functions below follow the same stucutre
    1) Remove the animation from the object
    2) Force the page to calculate where the img should be
    3) add the animation and let is play
*/
Jump_Button.addEventListener("click", () => {
    JW.classList.remove("jumper");
    
    // Line below is to force the browser to look at the cat again and make sure it is in the correct spot
    void JW.offsetWidth;
    JW.classList.add("jumper");

});

Shake_Button.addEventListener("click",() => {
        SW.classList.remove("shaker");
        void SW.offsetWidth;
        SW.classList.add("shaker");
    
    });

Fetch_Button.addEventListener("click",() =>{
        FW.classList.remove("fetcher");
        void FW.offsetWidth;
        FW.classList.add("fetcher");
});



Cat_Swap_Button.addEventListener("click", () => {
    let png = Math.floor(Math.random() * cat_pics.length); //Picks the random img

    Cat_Pic.src = cat_pics[png];


})

