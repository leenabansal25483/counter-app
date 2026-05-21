let count = 0;
        let value = document.getElementById("count");
        function updateColor(){

    if(count > 0){
        value.style.color = "green";
    }

    else if(count < 0){
        value.style.color = "red";
    }

    else{
        value.style.color = "black";
    }

}
        document.getElementById("increase").addEventListener("click", function(){
            count++;
            value.innerText = count;
                updateColor();

        });

        document.getElementById("decrease").addEventListener("click", function(){
            count--;
            value.innerText = count;
                updateColor();
        });

        document.getElementById("reset").addEventListener("click", function(){
            count = 0;
            value.innerText = count;
                updateColor();
        });
 


