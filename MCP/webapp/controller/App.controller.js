sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/m/MessageBox",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    "sap/ui/model/Sorter"
], function (Controller, MessageToast, MessageBox, Filter, FilterOperator, Sorter) {
    "use strict";

    return Controller.extend("shopping.app.controller.App", {
        onInit: function () {
            this._applyCatalogState();
        },

        formatCurrency: function (value) {
            return "INR " + Number(value || 0).toFixed(2);
        },

        formatStockState: function (stock) {
            if (stock <= 5) {
                return "Error";
            }

            if (stock <= 10) {
                return "Warning";
            }

            return "Success";
        },

        formatDeliveryText: function (date) {
            return date ? "Preferred delivery: " + date : "Delivery date not selected";
        },

        formatAmountLine: function (label, value) {
            return label + ": " + this.formatCurrency(value);
        },

        formatPromoText: function (promoCode) {
            return promoCode ? "Promo: " + promoCode : "No promo applied";
        },

        onGoToBookingPage: function () {
            this.byId("appNav").to(this.byId("bookingPage"));
        },

        onBackToCatalog: function () {
            this.byId("appNav").backToPage(this.byId("catalogPage").getId());
        },

        onSearchProducts: function () {
            this._applyCatalogState();
        },

        onCategorySelect: function (oEvent) {
            this.getOwnerComponent().getModel("ui").setProperty("/selectedCategory", oEvent.getParameter("key"));
            this._applyCatalogState();
        },

        onSortChange: function () {
            this._applyCatalogState();
        },

        onAddToCart: function (oEvent) {
            var oContext = oEvent.getSource().getBindingContext("products");
            var oProduct = oContext.getObject();
            var aCardItems = oEvent.getSource().getParent().getItems();
            var sSize = aCardItems[8].getSelectedKey();
            var iQuantity = parseInt(aCardItems[9].getValue(), 10) || 1;

            if (!sSize) {
                MessageToast.show("Please select a size first.");
                return false;
            }

            if (iQuantity > oProduct.stock) {
                MessageToast.show("Only " + oProduct.stock + " item(s) available in stock.");
                return false;
            }

            var oCartModel = this.getOwnerComponent().getModel("cart");
            var aItems = oCartModel.getProperty("/items");
            var oExistingItem = aItems.find(function (oItem) {
                return oItem.id === oProduct.id && oItem.size === sSize;
            });

            if (oExistingItem) {
                if (oExistingItem.quantity + iQuantity > oProduct.stock) {
                    MessageToast.show("Cart quantity exceeds available stock.");
                    return false;
                }

                oExistingItem.quantity += iQuantity;
                oExistingItem.amount = oExistingItem.quantity * oExistingItem.price;
            } else {
                aItems.push({
                    id: oProduct.id,
                    name: oProduct.name,
                    category: oProduct.category,
                    size: sSize,
                    quantity: iQuantity,
                    price: oProduct.price,
                    amount: iQuantity * oProduct.price,
                    badge: oProduct.badge
                });
            }

            this._refreshCartSummary(aItems);
            MessageToast.show(oProduct.name + " added to cart.");
            return true;
        },

        onBookNow: function (oEvent) {
            var bAdded = this.onAddToCart(oEvent);

            if (bAdded) {
                this.onGoToBookingPage();
            }
        },

        onCartQuantityChange: function (oEvent) {
            var oItem = oEvent.getSource().getBindingContext("cart").getObject();
            oItem.quantity = parseInt(oEvent.getParameter("value"), 10) || 1;
            oItem.amount = oItem.quantity * oItem.price;
            this._refreshCartSummary(this.getOwnerComponent().getModel("cart").getProperty("/items"));
        },

        onRemoveCartItem: function (oEvent) {
            var oCartModel = this.getOwnerComponent().getModel("cart");
            var aItems = oCartModel.getProperty("/items");
            var sPath = oEvent.getSource().getBindingContext("cart").getPath();
            var iIndex = parseInt(sPath.split("/").pop(), 10);

            aItems.splice(iIndex, 1);
            this._refreshCartSummary(aItems);
            MessageToast.show("Item removed from cart.");
        },

        onClearCart: function () {
            this.getOwnerComponent().getModel("cart").setData({
                items: [],
                totalAmount: 0,
                itemCount: 0,
                discount: 0,
                promoCode: "",
                finalAmount: 0
            });
            this.getOwnerComponent().getModel("ui").setProperty("/promoInput", "");
            MessageToast.show("Cart cleared.");
        },

        onApplyPromo: function () {
            var oUiModel = this.getOwnerComponent().getModel("ui");
            var oCartModel = this.getOwnerComponent().getModel("cart");
            var sCode = (oUiModel.getProperty("/promoInput") || "").trim().toUpperCase();
            var iTotal = oCartModel.getProperty("/totalAmount");
            var iDiscount = 0;

            if (!iTotal) {
                MessageToast.show("Add items to the cart before applying a promo code.");
                return;
            }

            if (sCode === "STYLE10") {
                iDiscount = Math.round(iTotal * 0.1);
            } else if (sCode === "PANT200") {
                iDiscount = 200;
            } else {
                MessageBox.error("Promo code not recognized. Try STYLE10 or PANT200.");
                return;
            }

            oCartModel.setProperty("/promoCode", sCode);
            oCartModel.setProperty("/discount", Math.min(iDiscount, iTotal));
            oCartModel.setProperty("/finalAmount", iTotal - oCartModel.getProperty("/discount"));
            MessageToast.show("Promo code applied successfully.");
        },

        onPlaceBooking: function () {
            var oCartModel = this.getOwnerComponent().getModel("cart");
            var oBookingModel = this.getOwnerComponent().getModel("booking");
            var aItems = oCartModel.getProperty("/items");
            var oBooking = oBookingModel.getData();

            if (!aItems.length) {
                MessageBox.error("Add at least one dress item before booking.");
                return;
            }

            if (!oBooking.customerName || !oBooking.mobile || !oBooking.address) {
                MessageBox.error("Please fill customer name, mobile number, and address.");
                return;
            }

            if (!oBooking.deliveryDate) {
                MessageBox.error("Please choose a preferred delivery date.");
                return;
            }

            var aHistory = oBookingModel.getProperty("/history").slice();
            aHistory.unshift({
                bookingId: "BK-" + Date.now(),
                customerName: oBooking.customerName,
                itemSummary: aItems.length + " design(s)",
                total: oCartModel.getProperty("/finalAmount") || oCartModel.getProperty("/totalAmount"),
                deliveryDate: oBooking.deliveryDate,
                paymentMethod: oBooking.paymentMethod
            });

            oBookingModel.setProperty("/history", aHistory);

            MessageBox.success(
                "Booking placed successfully for " + oBooking.customerName + ". Total amount: " +
                this.formatCurrency(oCartModel.getProperty("/finalAmount") || oCartModel.getProperty("/totalAmount"))
            );

            oCartModel.setData({
                items: [],
                totalAmount: 0,
                itemCount: 0,
                discount: 0,
                promoCode: "",
                finalAmount: 0
            });

            oBookingModel.setData({
                customerName: "",
                mobile: "",
                address: "",
                notes: "",
                deliveryDate: "",
                paymentMethod: "Cash on Delivery",
                history: aHistory
            });
            this.getOwnerComponent().getModel("ui").setProperty("/promoInput", "");
            this.onBackToCatalog();
        },

        _refreshCartSummary: function (aItems) {
            var iTotalAmount = aItems.reduce(function (iSum, oItem) {
                return iSum + oItem.amount;
            }, 0);

            var iItemCount = aItems.reduce(function (iSum, oItem) {
                return iSum + oItem.quantity;
            }, 0);

            var oCartModel = this.getOwnerComponent().getModel("cart");
            var iDiscount = Math.min(oCartModel.getProperty("/discount") || 0, iTotalAmount);
            oCartModel.setProperty("/items", aItems);
            oCartModel.setProperty("/totalAmount", iTotalAmount);
            oCartModel.setProperty("/itemCount", iItemCount);
            oCartModel.setProperty("/discount", iDiscount);
            oCartModel.setProperty("/finalAmount", iTotalAmount - iDiscount);
        },

        _applyCatalogState: function () {
            var oUiModel = this.getOwnerComponent().getModel("ui");
            var oBinding = this.byId("catalogGrid").getBinding("items");
            var sSearch = oUiModel.getProperty("/search");
            var sCategory = oUiModel.getProperty("/selectedCategory");
            var sSortBy = oUiModel.getProperty("/sortBy");
            var aFilters = [];
            var oSorter;

            if (!oBinding) {
                return;
            }

            if (sSearch) {
                aFilters.push(new Filter({
                    filters: [
                        new Filter("name", FilterOperator.Contains, sSearch),
                        new Filter("category", FilterOperator.Contains, sSearch),
                        new Filter("description", FilterOperator.Contains, sSearch),
                        new Filter("material", FilterOperator.Contains, sSearch)
                    ],
                    and: false
                }));
            }

            if (sCategory !== "All") {
                aFilters.push(new Filter("category", FilterOperator.EQ, sCategory));
            }

            if (sSortBy === "priceAsc") {
                oSorter = new Sorter("price", false);
            } else if (sSortBy === "priceDesc") {
                oSorter = new Sorter("price", true);
            } else if (sSortBy === "ratingDesc") {
                oSorter = new Sorter("rating", true);
            } else {
                oSorter = new Sorter("name", false);
            }

            oBinding.filter(aFilters);
            oBinding.sort(oSorter);
        }
    });
});
