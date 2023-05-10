/* eslint-disable quotes */
/* eslint-disable @typescript-eslint/quotes */
/* eslint-disable prettier/prettier */
import { integer, relationship, select, text } from "@keystone-next/fields";
import { list } from "@keystone-next/keystone/schema";
import { isSignedIn, rules } from "../access";

export const OrderItem = list({
  access: {
    create: isSignedIn,
    // You will have to see an OrderItem if they're in your Order, but we never associated a user with an orderItem.
    // So if you have access to your order, you
    read: rules.canManageOrderItems,
    update: () => false, // you have to return a arrow function that returns false
    delete: () => false,
  },
  fields: {
    name: text({ isRequired: true }),
    description: text({
      ui: {
        displayMode: "textarea",
      },
    }),
    photo: relationship({
      ref: "ProductImage",
      ui: {
        displayMode: "cards", // options are cards or select
        cardFields: ["image", "altText"],
        inlineCreate: { fields: ["image", "altText"] },
        inlineEdit: { fields: ["image", "altText"] },
      },
    }),
    price: integer(),
    quantity: integer(),
    order: relationship({ ref: "Order.items" }),
  },
});
