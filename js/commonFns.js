  
     
     
     // Load existing data or start with an empty array
      function loadData() {
         return JSON.parse(localStorage.getItem("employees")) || [];
      }

     // Save updated data
     function saveData(data) {
        localStorage.setItem("employees", JSON.stringify(data, null, 2));
     }

       // Define a JavaScript function called calculate_age with parameter dob (date of birth)
     function calculate_age(dob) { 
         const birthDate = new Date(dob);
         const currentDate = new Date(Date.now());
         // Calculate age
        let age = currentDate.getFullYear() - birthDate.getFullYear();
        const monthDifference = currentDate.getMonth() - birthDate.getMonth();
         // Adjust age if the birthday hasn't occurred yet this year
        if (monthDifference < 0 || (monthDifference === 0 && currentDate.getDate() < birthDate.getDate())) {
        age--;
        }
        return age;
    }

    function openAlertMsg(msg) {
          console.log("Alert Opened");
          document.getElementById("alertText").textContent = msg;
          document.getElementById("alertMsg").style.display = "block";
      }

         function closeModal(currentBox) {
         document.getElementById(currentBox).style.display = "none";
      }

  //  function deleteEmployeeById(empId) {
  //   console.log('in deleete');
  //     let employees = JSON.parse(localStorage.getItem("employees")) || [];
  //     employees = employees.filter(emp => emp.id !== empId);
  //    localStorage.setItem("employees", JSON.stringify(employees));
  //   }
  //   deleteEmployeeById('EMP1757510811603801'); 