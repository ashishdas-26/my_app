sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("project1.controller.View1", {
        onInit: function () {
            $.ajax({
                url: "./workflow/v1/workflow-instances",
                method: "GET",
                success: function (oData) {
                    console.log("Success:", oData);

                    var oModel = new sap.ui.model.json.JSONModel(oData);
                    this.getView().setModel(oModel, "workflow");
                }.bind(this),
                error: function (oError) {
                    console.error("Error:", oError);
                }
            });
        }
    });
});