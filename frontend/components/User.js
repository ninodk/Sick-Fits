import { gql, useQuery } from '@apollo/client';

export const CURRENT_USER_QUERY = gql`
  query {
    # We defined the User as a Authenticated Item but it could be something else like Authenticated Company. That's why Keystone keeps it as authenticated item
    # authenticatedItem returns a Union
    #   A union means it can return multiple types of values, it can return this or this (subtype/supertype)
    authenticatedItem {
      ... on User {
        # when the authenticated item returns a user "then on that user"
        id
        email
        name
        cart {
          id
          quantity
          product {
            id
            price
            name
            description
            photo {
              image {
                publicUrlTransformed
              }
            }
          }
        }
      }
    }
  }
`;
// Hook
export function useUser() {
  const { data } = useQuery(CURRENT_USER_QUERY);
  return data?.authenticatedItem;
}
