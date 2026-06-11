
        document.getElementById("add").addEventListener("click", function (){
            const num1 = Number(document.getElementById('first').value);
            const num2 = Number(document.getElementById('second').value);

            const results = num1 + num2;
            
            document.getElementById('output').textContent = results;
        });

        document.getElementById("sub").addEventListener("click", function (){
            const num1 = Number(document.getElementById('first').value);
            const num2 = Number(document.getElementById('second').value);

            const results = num1 - num2;
            
            document.getElementById('output').textContent = results;
        });

        document.getElementById("mul").addEventListener("click", function (){
            const num1 = Number(document.getElementById('first').value);
            const num2 = Number(document.getElementById('second').value);

            const results = num1 * num2;
            
            document.getElementById('output').textContent = results;
        });

        document.getElementById("div").addEventListener("click", function (){
            const num1 = Number(document.getElementById('first').value);
            const num2 = Number(document.getElementById('second').value);

            const results = num1 / num2;
            
            document.getElementById('output').textContent = results;
        });

        document.getElementById("clear").addEventListener("click", function(){
            document.getElementById('first').value = "";
            document.getElementById('second').value= "";

            document.getElementById('output').textContent ="";
        })
