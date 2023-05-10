/* eslint-disable quotes */
/* eslint-disable @typescript-eslint/quotes */
/* eslint-disable prettier/prettier */
import { integer, relationship, select, text } from "@keystone-next/fields";
import { list } from "@keystone-next/keystone/schema";
import { isSignedIn, rules } from "../access";

export const Product = list({
  // Access Control can be set on the entire list or specific fields
  //  Each access can indicate if it can CRUD it
  //  You can either declare it true or false wether someone can CRUD it or not
  //  OR assign a function to it that return true or false for us
  access: {
    create: isSignedIn,
    read: rules.canReadProduct,
    update: rules.canManageProducts,
    delete: rules.canManageProducts,
  },
  fields: {
    name: text({ isRequired: true }),
    description: text({
      ui: {
        displayMode: "textarea",
      },
    }),
    photo: relationship({
      ref: "ProductImage.product",
      ui: {
        displayMode: "cards", // options are cards or select
        cardFields: ["image", "altText"],
        inlineCreate: { fields: ["image", "altText"] },
        inlineEdit: { fields: ["image", "altText"] },
      },
    }),
    status: select({
      options: [
        {
          label: "Draft",
          value: "DRAFT",
        },
        {
          label: "Available",
          value: "AVAILABLE",
        },
        {
          label: "Unavailable",
          value: "UNAVAILABLE",
        },
      ],
      defaultValue: "DRAFT",
      ui: {
        displayMode: "segmented-control", // select box or segmented control (horizontal buttons)
        createView: { fieldMode: "hidden" }, // CreateView lets you set the UI for the field | Options are hidden or edit
      },
    }),
    price: integer(),
    user: relationship({
      ref: "User.products",
      defaultValue: ({ context }) => ({
        connect: { id: context.session.itemId },
      }),
    }),
  },
});
