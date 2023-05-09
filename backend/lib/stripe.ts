/* eslint-disable quotes */
/* eslint-disable @typescript-eslint/quotes */
/* eslint-disable prettier/prettier */
import Stripe from "stripe";

const stripeConfig = new Stripe(process.env.STRIPE_SECRET || "", {
  // We need to specify a api version of stripe bcs it changes all the time. It runs the old code for you until you upgrade your version
  apiVersion: "2020-08-27",
});

export default stripeConfig;
