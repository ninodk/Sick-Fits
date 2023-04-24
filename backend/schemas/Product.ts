/* eslint-disable quotes */
/* eslint-disable @typescript-eslint/quotes */
/* eslint-disable prettier/prettier */
import { integer, select, text } from "@keystone-next/fields";
import { list } from "@keystone-next/keystone/schema";

export const Product = list({
  // TODO:
  // Access:
  fields: {
    name: text({ isRequired: true }),
    description: text({
      ui: {
        displayMode: "textarea",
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
    // TODO: Photo
  },
});
