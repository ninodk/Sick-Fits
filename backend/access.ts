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
