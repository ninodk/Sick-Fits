/* eslint-disable quotes */
/* eslint-disable @typescript-eslint/quotes */
/* eslint-disable prettier/prettier */
import { ListAccessArgs } from "./types";

// At it simplest, the access control returns a yes or no value depending on the users session
//  This function has access to the context, inside the context we have access to the users session
export function isSignedIn({ session }: ListAccessArgs) {
  // !! takes the argument and determines wether it is true or not, converting it into a boolean
  //  !!undefined -> false
  //  !!{ email: 'hey' } -> true
  return !!session;
}
