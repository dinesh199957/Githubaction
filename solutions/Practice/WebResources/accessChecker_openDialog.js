function EsclateClaim(primaryControl)
{
var formContext = primaryControl;


 var confirmStrings = {
        text: "Are you sure you want to mark this claim as Critical and save the form?",
        title: "Confirm Priority Change",
        confirmButtonLabel: "OK",
        cancelButtonLabel: "Cancel"
    };

    // 3. Define the layout dimensions for the dialog box window
    var confirmOptions = { 
        height: 200, 
        width: 450 
    };

 Xrm.Navigation.openConfirmDialog(confirmStrings, confirmOptions).then(
        function (success) {
            if (success.confirmed) {
                // User clicked "OK"
                
                // 5. Update the Priority field (replace 'prioritycode' with your actual schema name)
                // Note: Option sets usually require the integer value (e.g., 100000000 or standard CRM value)
                var priorityAttribute = formContext.getAttribute("prioritycode");

}
}



}