sap.ui.define([
    "sap/ui/model/json/JSONModel"
], function (JSONModel) {
    "use strict";

    return {
        createProductsModel: function () {
            return new JSONModel({
                products: [
                    {
                        id: "SHIRT-01",
                        name: "Classic White Shirt",
                        category: "Shirt",
                        description: "A clean cotton shirt for office and casual wear.",
                        price: 1499,
                        image: "sap-icon://customer",
                        badge: "Best Seller",
                        material: "Cotton",
                        rating: 4.7,
                        stock: 16,
                        sizes: [
                            { key: "S", text: "Small" },
                            { key: "M", text: "Medium" },
                            { key: "L", text: "Large" },
                            { key: "XL", text: "Extra Large" }
                        ]
                    },
                    {
                        id: "SHIRT-02",
                        name: "Blue Denim Shirt",
                        category: "Shirt",
                        description: "Soft denim shirt with a modern fit.",
                        price: 1899,
                        image: "sap-icon://person-placeholder",
                        badge: "Trending",
                        material: "Denim",
                        rating: 4.5,
                        stock: 10,
                        sizes: [
                            { key: "M", text: "Medium" },
                            { key: "L", text: "Large" },
                            { key: "XL", text: "Extra Large" }
                        ]
                    },
                    {
                        id: "SHIRT-03",
                        name: "Printed Casual Shirt",
                        category: "Shirt",
                        description: "Weekend-ready printed shirt with a relaxed profile.",
                        price: 1699,
                        image: "sap-icon://palette",
                        badge: "New Arrival",
                        material: "Linen Blend",
                        rating: 4.3,
                        stock: 8,
                        sizes: [
                            { key: "S", text: "Small" },
                            { key: "M", text: "Medium" },
                            { key: "L", text: "Large" }
                        ]
                    },
                    {
                        id: "PANT-01",
                        name: "Formal Black Pant",
                        category: "Pant",
                        description: "Tailored black pant for business and events.",
                        price: 2199,
                        image: "sap-icon://suitcase",
                        badge: "Premium",
                        material: "Poly Viscose",
                        rating: 4.8,
                        stock: 12,
                        sizes: [
                            { key: "30", text: "30" },
                            { key: "32", text: "32" },
                            { key: "34", text: "34" },
                            { key: "36", text: "36" }
                        ]
                    },
                    {
                        id: "PANT-02",
                        name: "Casual Khaki Pant",
                        category: "Pant",
                        description: "Comfort-fit khaki pant for everyday use.",
                        price: 1999,
                        image: "sap-icon://product",
                        badge: "Daily Wear",
                        material: "Stretch Cotton",
                        rating: 4.4,
                        stock: 20,
                        sizes: [
                            { key: "30", text: "30" },
                            { key: "32", text: "32" },
                            { key: "34", text: "34" },
                            { key: "36", text: "36" }
                        ]
                    },
                    {
                        id: "PANT-03",
                        name: "Slim Fit Navy Pant",
                        category: "Pant",
                        description: "Sharp navy pants designed for modern office styling.",
                        price: 2399,
                        image: "sap-icon://shipping-status",
                        badge: "Office Pick",
                        material: "Wool Blend",
                        rating: 4.6,
                        stock: 6,
                        sizes: [
                            { key: "30", text: "30" },
                            { key: "32", text: "32" },
                            { key: "34", text: "34" },
                            { key: "36", text: "36" }
                        ]
                    }
                ]
            });
        },

        createCartModel: function () {
            return new JSONModel({
                items: [],
                totalAmount: 0,
                itemCount: 0,
                discount: 0,
                promoCode: "",
                finalAmount: 0
            });
        },

        createBookingModel: function () {
            return new JSONModel({
                customerName: "",
                mobile: "",
                address: "",
                notes: "",
                deliveryDate: "",
                paymentMethod: "Cash on Delivery",
                history: []
            });
        },

        createUiModel: function () {
            return new JSONModel({
                search: "",
                selectedCategory: "All",
                sortBy: "nameAsc",
                categories: [
                    { key: "All", text: "All" },
                    { key: "Shirt", text: "Shirts" },
                    { key: "Pant", text: "Pants" }
                ],
                promoInput: ""
            });
        }
    };
});
