const { TextBoxPage } = require("../../pageObjects/textBoxPage");
const { CheckboxPage } = require("../../pageObjects/checkBoxPage");
const { RadioButtonsPage } = require("../../pageObjects/radioButtonsPage");
const { ButtonsPage } = require("../../pageObjects/buttonsPage");
const { WebTablesPage } = require("../../pageObjects/webTablesPage");

describe('DEMO QA', () => {
  context('Text Box tests', () => {
    beforeEach(() => {
      //cy.visit('/text-box')
      TextBoxPage.visit();
    })

    it('Input information and validate', () => {
      //Set full name value
      //cy.get('input[id="userName"]').type('Jone Doe');
      TextBoxPage.userNameField.type('Jone Doe');
      //Set email value
      //cy.get('input#userEmail').type('xxx@yyy.com');
      TextBoxPage.emailField.type('xxx@yyy.com');
      //Set current address value
      //cy.get('textarea#currentAddress').type('Address 1');
      TextBoxPage.currentAddressField.type('Address 1');
      //Set permanent address value
      //cy.get('textarea#permanentAddress').type('Address B');
      TextBoxPage.permanentAddressField.type('Address B');
      //Click on submit 
      //cy.get('button#submit').click();
      TextBoxPage.submitButton.click();
      //Validate output
      //cy.get('p#name').should('have.text', 'Name:Jone Doe');
      TextBoxPage.nameOutput.should('have.text', 'Name:Jone Doe');
      //cy.get('p#email').should('have.text', 'Email:xxx@yyy.com');
      TextBoxPage.emailOutput.should('have.text', 'Email:xxx@yyy.com');
      //cy.get('p#currentAddress').should('contain.text', 'Current Address :Address 1');
      TextBoxPage.currentAddressOutput.should('contain.text', 'Current Address :Address 1');
      //cy.get('p#permanentAddress').should('contain.text', 'Permananet Address :Address B');
      TextBoxPage.permanentAddressOutput.should('contain.text', 'Permananet Address :Address B');
    });

    it('Incorrect email', () => {
        TextBoxPage.emailField.should('not.have.class', 'field-error');
        //Set incorrect email
        TextBoxPage.emailField.type('aaa@bbb@ccc.com');
        //Click submit button
        TextBoxPage.submitButton.click();
        //Validate the red border around the emailField
        TextBoxPage.emailField.should('have.class', 'field-error');
    });
  });

    context('Checkbox tests', () => {
        beforeEach(() => {
            CheckboxPage.visit();
    });

    it('Check checkboxes', () => {
        //Expand All folders
        CheckboxPage.expandFolder('Home');
        CheckboxPage.expandFolder('Desktop');
        CheckboxPage.expandFolder('Documents');
        CheckboxPage.expandFolder('WorkSpace');
        CheckboxPage.expandFolder('Office');
        CheckboxPage.expandFolder('Downloads');

        //Check: Notes, Angular, Private, Excel File.doc
        CheckboxPage.CheckboxPage('Notes');
        CheckboxPage.CheckboxPage('Angular');
        CheckboxPage.CheckboxPage('Private');
        CheckboxPage.CheckboxPage('Excel File.doc');

        //Validate that output contains all the checked checkboxes
        CheckboxPage.resultsOutput.should('contain.text', 'You have selected :notesangularprivateexcelFile');

        //You have selected :notes angular private excelFile
        CheckboxPage.textSuccess.should('contain.text', 'notes');
        CheckboxPage.textSuccess.should('contain.text', 'angular');
        CheckboxPage.textSuccess.should('contain.text', 'private');
        CheckboxPage.textSuccess.should('contain.text', 'excelFile');
    });
  });

  context('Checkbox tests', () => {
    beforeEach(() => {
      RadioButtonsPage.visit();
    });

    it('second lecture test 2- Radio buttons', () => {
        RadioButtonsPage.yesButton.click();
        RadioButtonsPage.resultsOutput.should('contain.text', 'You have selected Yes');
        RadioButtonsPage.textSuccess.should('contain.text', 'Yes');
        RadioButtonsPage.impressiveButton.click();
        RadioButtonsPage.resultsOutput.should('contain.text', 'You have selected Impressive');
        RadioButtonsPage.textSuccess.should('contain.text', 'Impressive');
        RadioButtonsPage.noButton.should('have.class', 'disabled');
        RadioButtonsPage.noButton.should('have.attr', 'disabled');
        RadioButtonsPage.noButton.should('be.disabled');
    });
  })

context('Buttons tests', () => {
    beforeEach(() => {
      ButtonsPage.visit();
    });

    it('second lecture test 3- buttons', () => {
        // Perform a double click
        ButtonsPage.doubleClickMeButton.dblclick();
        //Validate Message
        ButtonsPage.doubleClickMessage.should('contain.text', 'You have done a double click');
        // Perform a right click
        ButtonsPage.rightClickMeButton.rightclick();
        //Validate Message
        ButtonsPage.rightClickMessage.should('contain.text', 'You have done a right click');
        // Perform a click on Click Me button
        ButtonsPage.clickMeButton.click();
        //Validate Message
        ButtonsPage.clickMessage.should('contain.text', 'You have done a dynamic click');
    });
  })

  context('Tables tests', () => {
    beforeEach(() => {
      WebTablesPage.visit();
    });

    it.only('second lecture test 4- tables', () => {
        const testData = {
            name: 'John',
            lastName: 'Doe',
            email: 'aaa@bbb.com',
            age: '99',
            salary: '1000000',
            department: 'Finance',
        }

        // Click on add button
        WebTablesPage.addButton.click();
        // Set first name
        WebTablesPage.firstNameField.enter(testData.name);
        // Set last name
        WebTablesPage.ageField.enter(testData.lastName);
        // Set e-mail
        WebTablesPage.emailField.enter(testData.email);
        // Set age
        WebTablesPage.ageField.enter(testData.age);
        // Set salary
        WebTablesPage.salaryField.enter(testData.salary);
        // Set department
        WebTablesPage.departmentField.enter(testData.department);
        // Click on Submit button
        WebTablesPage.submitButton.click();
        // Search by using the previously entered email
        WebTablesPage.searchField.type(testData.email);
        // Validate that we see one row
        WebTablesPage.rows.should('have.length', 1);
        // Validate that this row contains previously set information
        WebTablesPage.rowCellBasedOnIndex(0).should('contain.text', testData.name);
        WebTablesPage.rowCellBasedOnIndex(1).should('contain.text', testData.lastName);
        WebTablesPage.rowCellBasedOnIndex(2).should('contain.text', testData.email);
        WebTablesPage.rowCellBasedOnIndex(3).should('contain.text', testData.age);
        WebTablesPage.rowCellBasedOnIndex(4).should('contain.text', testData.salary);
        WebTablesPage.rowCellBasedOnIndex(5).should('contain.text', testData.department);
    });
  })
});