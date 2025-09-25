function validateForm(validateFirstName,validateLastName,validateFullName,validateEmail,validateDOB) {
   //  e.preventDefault();
        let isValid = true;

        // Reset errors
        $(".form-group").removeClass("has-error has-success");
        $(".help-block").text("");

        // First Name validation
        const firstname = $(`[name='${validateFirstName}']`).val().trim();
        //const firstname = validateFirstName.trim();
        if (firstname === "") {
          setError(validateFirstName, "First name is required");
          isValid = false;
        } else if (!/^[A-Za-z]{2,}$/.test(firstname)) {
          setError(validateFirstName, "First name must be at least 2 letters");
          isValid = false;
        } else {
          setSuccess(validateFirstName);
        }

        // Last Name validation
        const lastname = $(`[name='${validateLastName}']`).val().trim();
       // const lastname = validateLastName.trim();
        if (lastname === "") {
          setError(validateLastName, "Last name is required");
          isValid = false;
        } else if (!/^[A-Za-z]{1,}$/.test(lastname)) {
          setError(validateLastName, "Last name must be at least 1 letter");
          isValid = false;
        } else {
          setSuccess(validateLastName);
        }

        // Full Name validation
        const fullname = $(`[name='${validateFullName}']`).val().trim();
        //const fullname = validateFullName.trim();
        if (fullname === "") {
          setError(validateFullName, "Full name is required");
          isValid = false;
        } else if (!/^[A-Za-z ]{3,}$/.test(fullname)) {
          setError(validateFullName, "Full name must be at least 3 characters (letters only)");
          isValid = false;
        } else {
          setSuccess(validateFullName);
        }

        // Email validation
      //  const emailInput = $(`[name='${validateEmail}']`).get(0);
        const email = $(`[name='${validateEmail}']`).val().trim();
        // const email = validateEmail.trim();
       
        //  emailInput.setCustomValidity("");
        if (email === "") {
          setError(validateEmail, "Email is required");
          isValid = false;
        } 
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        //   else if (/^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(email)) {
          
            setError(validateEmail, "Please enter a valid email address");
            isValid = false;
          } else {
          setSuccess(validateEmail);
          }

        // DOB validation
       const dob = $(`[name='${validateDOB}']`).val();
      //   const dob = validateDOB;
        if (dob === "") {
          setError(validateDOB, "Date of birth is required");
          isValid = false;
        } else if (new Date(dob) > new Date()) {
          setError(validateDOB, "Date of birth cannot be in the future");
          isValid = false;
        } else {
          setSuccess(validateDOB);
        }
       
        return isValid;
      }

      function setError(fieldName, message) {
        const group = $("[name='" + fieldName + "']");
        console.log("fieldName");
        console.log(fieldName);
          console.log("message");
        console.log(message);
        group.siblings(".help-block").addClass("has-error").removeClass("has-success").text(message);
        $(".help-block").css("min-height","20px");
      }

      function setSuccess(fieldName) {
        const group = $("[name='" + fieldName + "']");
        group.siblings(".help-block").addClass("has-success").removeClass("has-error").text("Looks good!");
         $(".help-block").css("min-height","20px");
      }