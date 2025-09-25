The Project Structure:

css/style.css -  CSS file for styling the pages
Images/logo.png – Logo for the application
js/commonFns.js – contains the common functions which are used on both the Home Page and the Employees List page to enhance reusability and modularity.
Js/querybuilder.js – contains code for the Query Builder Functionality
Js/validateForm.js – contains code to check the form validation.
Employees.html – contains the HTML code for the employees page
Index – contains HTML code for the Home Page
README.doc – README file which has – the Project Structure, Steps to run the project, Screenshots and the Assumptions/Limitations.

Here are the steps for running the Project:
Home Screen:
 
1.	Enter the Employee Details on the Form.
2.	When the title is selected by the user, [Mr., Mrs., Miss], then the Gender Dropdown will be automatically populated based on the title.
3.	The fields – First Name, Last Name, Full Name, Email and the DOB are properly Validated for the empty inputs as well as wrong inputs.
4.	Once all the fields are validated properly for the right inputs, and when the user clicks on the “Save” Button – An alert box will be shown to the users saying that “Your Data has been saved to the LocalStorage JSON Variable - employees!”.
5.	If you provide another Users’ data and click on “Save” button, those data also will get appended to the local Storage JSON Variable – employees. You can see all the JSON variables on the console. [Note that the Emp ID has been created uniquely for each employee upon saving the data].
Employees List Page:
1.	Here, the data from the local Storage JSON variable is showed in the table.
2. Click the “Edit” icon to edit and update the row you want. Once you click the Edit icon – it will show the Modal Box for editing and updating the corresponding row.
3. If you want to make a change for the Role as “BackEnd Developer” from “Front End Developer”, then make the change and click on “Update” button.
4.	Once you click on the “Update” button – the following Alert Box will appear.
5.	It will search the updated employee ID in the localStorage employees object and update the corresponding values. Ie., the localstorage JSON object has been updated with the newly updated data. And the updated data also will reflect on the table.
6.	Since we changed the role as “BackEnd Developer” for the employee TraceNew Lang, it is getting reflected on the table.
7. Validation Errors will be showed for the wrong inputs.
 
Query Builder Functionality:
1. Click on the Search Button on the Employees List Page – to show up the Query Builder Modal Box.
2. Build the required Query. [As specified in the Design Specification Excel Sheet – I am using this Query - age => 20 && gender == female && (first name != abc || dob < 10.10.2010).
3. Now click on the “Search” button.
4. Now the data which satisfies the Query will show up on the table. This is done by returning the SQL query from the querybuilder.js and change it to the corresponding Javascript Expression. Then by using the Expression as a condition, I am searching and filtering the corresponding data from the localstorage JSON variable – employees.
5. Click on the “Clear Filter” button to clear the filter Query and show the old data from the “JSON”.
 
Mobile Responsive for the Table:
 1. You can scroll to the right to view the full content.
 2. The Update Modal Box on the Mobile with errors:
 3. The Update Modal Box without Errors:
 4. Query Builder Modal Box:
 
My Assumptions/Limitations:
--- In the browser (Vanilla JS frontend only) → ❌ You cannot directly save a JSON file inside your project folder, because the browser has no permission to write to your local filesystem or the server. You can only download the file to the user’s machine.
--- Hence, I just created the JSON data on clicking Submit button - instead of creating it as a local file.
--- Since I have mainly used vanilla javascript for the project and it will run locally, Had to keep the repeated code for the header and footer for the 2 pages.
