/* eslint-disable quotes */
/* eslint-disable @typescript-eslint/quotes */
/* eslint-disable prettier/prettier */
import { relationship, text } from "@keystone-next/fields";
import { list } from "@keystone-next/keystone/schema";

export const Role = list({
  fields: {
    name: text({ isRequired: true }),
    assignedTo: relationship({
      ref: "User.role", // TODO: Add this to the user
      many: true,
      ui: {
        itemView: {
          fieldMode: "read",
        },
      },
    }),
  },
});
