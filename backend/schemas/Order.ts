/* eslint-disable quotes */
/* eslint-disable @typescript-eslint/quotes */
/* eslint-disable prettier/prettier */
import {
  integer,
  relationship,
  select,
  text,
  virtual,
} from "@keystone-next/fields";
import { list } from "@keystone-next/keystone/schema";
import formatMoney from "../lib/formatMoney";

export const Order = list({
  fields: {
    // virtual field is calculated on demand, not stored in the database, but generated as we need it
    //  if it's not going to be in the db, then we need to specify what type it'll return
    label: virtual({
      graphQLReturnType: "String",
      resolver(item) {
        return `Order ${item.id} with a total of ${formatMoney(item.total)}`;
      },
    }),
    total: integer(),
    items: relationship({ ref: "OrderItem.order", many: true }),
    user: relationship({ ref: "User.orders" }),
    charge: text(),
  },
});
