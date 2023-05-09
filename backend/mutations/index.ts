/* eslint-disable quotes */
/* eslint-disable @typescript-eslint/quotes */
/* eslint-disable prettier/prettier */
import { graphQLSchemaExtension } from "@keystone-next/keystone/schema";
import addToCart from "./addToCart";
import checkout from "./checkout";
// Making a fake syntax highlighter because the functions expects a raw string
//  String.raw will take in a tag template literal and return the text that is inside the quotes
const graphql = String.raw;
export const extendGraphqlSchema = graphQLSchemaExtension({
  // Type Defs indicates name of the method, what arguments does it take and what does it return
  typeDefs: graphql`
    type Mutation {
      addToCart(productId: ID): CartItem
      checkout(token: String!): Order
    }
  `,
  // Resolvers are links to Node.js functions that will run when does things are requested upon via the GraphQL API
  resolvers: {
    Mutation: {
      addToCart,
      checkout,
    },
  },
});
