/* eslint-disable quotes */
/* eslint-disable @typescript-eslint/quotes */
/* eslint-disable prettier/prettier */
/* eslint-disable */
import { KeystoneContext } from "@keystone-next/types";
import {
  CartItemCreateInput,
  OrderCreateInput,
} from "../.keystone/schema-types";
import stripeConfig from "../lib/stripe";

const graphql = String.raw;
// The 2nd argument of the checkout function are the Arguments
//  We destructuring our token by args.token
//  This is way of declaring an interface might be easier to read
interface Arguments {
  token: string;
}
async function checkout(
  root: any,
  { token }: Arguments,
  context: KeystoneContext
): Promise<OrderCreateInput> {
  // 1. Make sure they are signed in
  const userId = context.session.itemId;
  if (!userId) {
    throw new Error("Sorry! You must be signed in to create an order!");
  }
  // 2. Query the current user
  const user = await context.lists.User.findOne({
    where: { id: userId },
    resolveFields: graphql` 
      id
      name
      email
      cart {
        id
        quantity
        product {
          name
          price
          description
          id
          photo {
            id
            image {
              id
              publicUrlTransformed
            }
          }
        }
      }
    `,
  });
  console.dir(user, { depth: null }); // You can pass it a depth of null and it won't truncate any objects that you're logging in your terminal
  // 3. Calculate the total price
  //  We got to filter out the cartItems that has no product in them!!
  const cartItems = user.cart.filter((cartItem) => cartItem.product);
  const amount = cartItems.reduce(function (
    tally: number,
    cartItem: CartItemCreateInput
  ) {
    return tally + cartItem.quantity * cartItem.product.price;
  },
  0);
  console.log(amount);

  // 4. Create the charge (payment) with Stripe library
  const charge = await stripeConfig.paymentIntents
    .create({
      amount,
      currency: "USD",
      confirm: true, // True means that the payment will happen in an instant. The card gets charged immediately
      payment_method: token, // token gets send in from our browser
    })
    .catch((err) => {
      console.log(err);
      throw new Error(err.message);
    });
  console.log(charge);

  // 5. Convert the cartItems to OrderItems
  const orderItems = cartItems.map((cartItem) => {
    const orderItem = {
      name: cartItem.product.name,
      description: cartItem.product.description,
      price: cartItem.product.price,
      quantity: cartItem.quantity,
      photo: {
        // A way to make a relationship
        connect: {
          id: cartItem.product.photo.id,
        },
      },
    };
    return orderItem;
  });
  // 6. Create the order and return in
  const order = await context.lists.Order.createOne({
    data: {
      total: charge.amount,
      charge: charge.id,
      items: {
        // We can create OrderItems in an instant from here. We give it an array of OrderItems to create and will do this first before anything else
        create: orderItems,
      },
      user: {
        connect: {
          id: userId,
        },
      },
    },
  });
  // 7. Clean up any old cart items
  //  We need to map over the unfiltered user cartItems, so that wether or not it has a product, they all get deleted after checkout.
  //    Filtered cartItems: const cartItemIds = user.cart.map((cartItem) => cartItem.id);
  //    Unfiltered cartItems: user.cart
  const cartItemIds = user.cart.map((cartItem) => cartItem.id);
  await context.lists.CartItem.deleteMany({
    ids: cartItemIds,
  });
  return order;
}
export default checkout;
