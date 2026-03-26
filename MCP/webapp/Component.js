sap.ui.define([
    "sap/ui/core/UIComponent",
    "shopping/app/model/models"
], function (UIComponent, models) {
    "use strict";

    return UIComponent.extend("shopping.app.Component", {
        metadata: {
            manifest: "json"
        },

        init: function () {
            UIComponent.prototype.init.apply(this, arguments);
            this.setModel(models.createProductsModel(), "products");
            this.setModel(models.createCartModel(), "cart");
            this.setModel(models.createBookingModel(), "booking");
            this.setModel(models.createUiModel(), "ui");
        }
    });
});
