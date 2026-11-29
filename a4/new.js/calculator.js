<!DOCTYPE html>
<html>
  <body>
   <p>function can access variables defined in the function</p>
     <button type="button" onclick="myFunction()">Try it</button>
     <p id="demo"></p>
     <p id="demo1"></p>
     <script>
      var b = 10; // global variable
      function myFunction() {
        var a = 4; // local variable
        document.getElementById("demo").innerHTML = a * b;
        document.getElementById("demo1").innerHTML = a * b;
      }
     </script>
  </body>
</html>