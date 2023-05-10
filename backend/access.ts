/* eslint-disable quotes */
/* eslint-disable @typescript-eslint/quotes */
/* eslint-disable prettier/prettier */
import { ListAccessArgs } from "./types";
import { permissionsList } from "./schemas/fields";
// At it simplest, the access control returns a yes or no value depending on the users session
//  This function has access to the context, inside the context we have access to the users session
export function isSignedIn({ session }: ListAccessArgs) {
  // !! takes the argument and determines wether it is true or not, converting it into a boolean
  //  !!undefined -> false
  //  !!{ email: 'hey' } -> true
  return !!session;
}

// Checking if a user has a specific permission
//  Using the keys of the permissionsList from fields.ts
// Object.fromEntries takes an array of key value pairs and turns into an object
const generatedPermissions = Object.fromEntries(
  permissionsList.map((permission) => [
    permission,
    function ({ session }: ListAccessArgs) {
      return !!session?.data.role?.[permission]; // permission will be equal to canManageProducts, can..., ...
    },
  ])
);
// Permissions check if someone meets a criteria - yes or no
export const permissions = {
  ...generatedPermissions,
  // You can add your own additional permission functions here
  //  An example
  isAwesome({ session }: ListAccessArgs): boolean {
    return session?.data.name.includes("nino");
  },
};

// Rule based functions
//  Logical functions that can be used for list access (products, users, orders, ...) and allows us to either return a boolean,
//  but also a set of filters that can limit the number of items they can update
// Rules can return a boolean or a filter which limits which products they can CRUD.
export const rules = {
  canManageProducts({ session }: ListAccessArgs) {
    // 0. Checking if there is a user signed in, if not, not authorised to see any of this
    if (!isSignedIn({ session })) {
      return false;
    }
    // 1. Do they have the permission of canManageProducts?
    if (permissions.canManageProducts({ session })) {
      return true;
    }
    // 2. If not, do they own this item?
    return { user: { id: session.itemId } }; // WHERE Filter
  },
  canReadProduct({ session }: ListAccessArgs) {
    // 0. Checking if there is a user signed in, if not, not authorised to see any of this
    if (!isSignedIn({ session })) {
      return false;
    }
    // If they have the permission to manage all products
    if (permissions.canManageProducts({ session })) {
      return true; // they can read everything
    }
    // Otherwise, they should only see available products (based on the status fields)
    return { status: "AVAILABLE" }; // Where clause
  },
  canOrder({ session }: ListAccessArgs) {
    // 0. Checking if there is a user signed in, if not, not authorised to see any of this
    if (!isSignedIn({ session })) {
      return false;
    }
    // 1. Do they have the permission of canManageCart?
    if (permissions.canManageCart({ session })) {
      return true;
    }
    // 2. If not, user should only be able to update the item they own
    return { user: { id: session.itemId } }; // WHERE Filter
  },
  canManageOrderItems({ session }: ListAccessArgs) {
    // 0. Checking if there is a user signed in, if not, not authorised to see any of this
    if (!isSignedIn({ session })) {
      return false;
    }
    // 1. Do they have the permission of canManageCart?
    if (permissions.canManageCart({ session })) {
      return true;
    }
    // 2. If not, user should only be able to manage order items if the order is associated with the current user
    return { order: { user: { id: session.itemId } } }; // WHERE Filter
  },
  canManageUsers({ session }: ListAccessArgs) {
    // 0. Checking if there is a user signed in, if not, not authorised to see any of this
    if (!isSignedIn({ session })) {
      return false;
    }
    // 1. Do they have the permission of canManageUsers?
    if (permissions.canManageUsers({ session })) {
      return true;
    }
    // 2. If not, user should only be able to update themselves
    //  remark: we don't have an associated user with User, it's just an id
    return { id: session.itemId }; // WHERE Filter
  },
};
