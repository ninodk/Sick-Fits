import { ApolloClient, ApolloLink, InMemoryCache } from '@apollo/client';
import { onError } from '@apollo/link-error';
import { getDataFromTree } from '@apollo/client/react/ssr';
import { createUploadLink } from 'apollo-upload-client';
import withApollo from 'next-with-apollo';
import { endpoint, prodEndpoint } from '../config';
import paginationField from './paginationField';

function createClient({ headers, initialState }) {
  // 1. Creating a ApolloClient, and takes an ApolloLink
  return new ApolloClient({
    link: ApolloLink.from([
      // onError: An Error Handling Link
      //  It takes in two different types of errors in that can happen in your GraphQL request
      //    1. GraphQL Errors
      //    2. Network Error
      onError(({ graphQLErrors, networkError }) => {
        // ex. Password was wrong or requesting a field that does not exist
        if (graphQLErrors)
          graphQLErrors.forEach(({ message, locations, path }) =>
            console.log(
              `[GraphQL error]: Message: ${message}, Location: ${locations}, Path: ${path}`
            )
          );
        // ex. Network outage, CORS issues, or forgot to start the backend in our case
        if (networkError)
          console.log(
            `[Network error]: ${networkError}. Backend is unreachable. Is it running?`
          );
      }),
      // UploadLink (HttpLink + upload code)
      //  this uses apollo-link-http under the hood, so all the options here come from that package
      createUploadLink({
        uri: process.env.NODE_ENV === 'development' ? endpoint : prodEndpoint,
        fetchOptions: {
          // Whenever it goes of fetching data from our graphql endpoint, should it send cookies along for the ride?
          credentials: 'include', // include means yes, we need to see if users are logged in order to determine what they're allowed to do or what pieces of information they're allowed to see
        },
        // pass the headers along from this request. This enables SSR with logged in state
        //  By sending along all cookies and headers with every single request it allows us to render all of the logged in states on the server side
        //  This way you don't get that weird flicker that says you need to sign in for a second, after you actually did.
        //  We put a JWT Token in the cookie and not local storage, because local storage can't be send to the server when someone refreshes the page,
        //    but cookies can be!! By giving fetchOptions including credentials and header through the UploadLink!!
        headers,
      }),
    ]),
    // Where will we be storing the cache?
    //  Most popular way is in memory, or in the browser
    cache: new InMemoryCache({
      typePolicies: {
        Query: {
          fields: {
            // TODO: We will add this together!
            allProducts: paginationField(),
          },
        },
      },
      // Because we initially render our views on the server, we need to "hot potato" all the data that was collected on the Server Apollo Client to the Client side
    }).restore(initialState || {}),
  });
}
// withApollo package
//  Allows us to crawl all of our pages and components and look for any queries that we have, so queries for products and users
//  It will crawl them and make sure that we have fetched, and it will wait for all that data to be fetched, before the server sends the HTML from the server to the client
export default withApollo(createClient, { getDataFromTree });
