/* eslint-disable @typescript-eslint/quotes */
/* eslint-disable quotes */
/* eslint-disable prettier/prettier */
// eslint-disable-next-line @typescript-eslint/quotes, quotes
import "dotenv/config";
import { config, createSchema } from "@keystone-next/keystone/schema";
import { createAuth } from "@keystone-next/auth";
import {
  withItemData,
  statelessSessions,
} from "@keystone-next/keystone/session";
import { User } from "./schemas/User";
import { Product } from "./schemas/Product";
import { ProductImage } from "./schemas/ProductImage";
import { CartItem } from "./schemas/CartItem";
import { Order } from "./schemas/Order";
import { OrderItem } from "./schemas/OrderItem";
import { Role } from "./schemas/Role";
import { insertSeedData } from "./seed-data";
import { sendPasswordResetEmail } from "./lib/mail";
import { extendGraphqlSchema } from "./mutations";
import { permissionsList } from "./schemas/fields";
// Connnect with our database or when it is unavailable fallback on local
const databaseURL =
  process.env.DATABASE_URL || "mongodb://localhost/keystone-sick-fits-tutorial";

const sessionConfig = {
  // Lifetime of the cookie that specifies how long the user stays logged in
  maxAge: 60 * 60 * 24 * 360, // seconds x minutes x hours x days
  // when generating the cookie u need a secret ; should not be available to anyone
  secret: process.env.COOKIE_SECRET,
};

const { withAuth } = createAuth({
  listKey: "User", // It needs to new which schema is going to be responsible for being the user (forex Customer, User, ...)
  identityField: "email", // Which field is going to identify the user
  secretField: "password",
  initFirstItem: {
    // If we turn on auth, but there is no auth user yet, then how do we auth? It gives us a initial form
    fields: ["name", "email", "password"],
    // TODO: Add in initial roles here
  },
  passwordResetLink: {
    async sendToken(args) {
      // send the email
      await sendPasswordResetEmail(args.token, args.identity);
    },
  },
});

export default withAuth(
  config({
    server: {
      cors: {
        // Because the backend runs on a different port we need to allow to let the data go from the backend to the frontend
        origin: [process.env.FRONTEND_URL],
        credentials: true, // It will pass along the cookie
      },
    },
    db: {
      adapter: "mongoose",
      url: databaseURL,
      async onConnect(keystone) {
        console.log("Connected to the database!");
        console.log(keystone);

        // We don't want to seed our database everytime we run it, only when someone passes an argument to keystone
        if (process.argv.includes("--seed-data")) {
          await insertSeedData(keystone);
        }
      },
    },
    // Keystone refers to our datatypes as lists (list of users, products, items)
    lists: createSchema({
      // Schema items (DataTypes) go in here
      User, //= User: User
      Product,
      ProductImage,
      CartItem,
      OrderItem,
      Order,
      Role,
    }),
    extendGraphqlSchema,
    // Do you want people to access the Keystone UI to manage items?
    ui: {
      // TODO: Change this to roles
      // isAccessAllowed: () => true, // This allows anybody to have access
      // Show the UI only for people who pass this test
      isAccessAllowed: ({ session }) =>
        // console.log(session); // This writes our information about the user who is signed in to the console
        !!session?.data,
    },
    session: withItemData(statelessSessions(sessionConfig), {
      // GraphQL Query
      //  Passes the id in any other data we query along with every single session
      User: `id name email role { ${permissionsList.join(" ")} }`,
    }),
  })
);
