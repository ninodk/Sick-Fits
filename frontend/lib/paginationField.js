import gql from 'graphql-tag';
import { PAGINATION_QUERY } from '../components/Pagination';

export default function paginationField() {
  return {
    keyArgs: false, // tells Apollo we will take care of everything
    // READ FUNCTION
    // It takes a few arguments
    //  existing items if there are any
    //  an object which we destructurise
    //    args are the first and skip values
    //    cache itself
    read(existing = [], { args, cache }) {
      console.log({ existing, args, cache });
      const { skip, first } = args;
      // Read the number of items on the page from the cache
      const data = cache.readQuery({ query: PAGINATION_QUERY });
      const count = data?._allProductsMeta?.count;
      const page = skip / first + 1;
      const pages = Math.ceil(count / first);

      // Check if we have existing items
      //  slice(skip, skip + first) -> ex: start at two and go until you hit four and gives us 2 (bcs we are now showing 2 per page)
      //  .filter because the items could be possible undefined
      const items = existing.slice(skip, skip + first).filter((x) => x); // ex: start at two and go until you hit four and gives us 2 (bcs we are now showing 2 per page)
      // If
      //  there items
      //  AND there aren't enough items  to satisfy how many were requested
      //  AND we are on the last page
      // THEN JUST SEND IT!
      if (items.length && items.length !== first && page === pages) {
        return items;
      }
      if (items.length !== first) {
        // We don't have any items, we must go to the network to fetch them
        return false;
      }
      // If there are any items, return them, and we don't have to go to the network
      if (items.length) {
        console.log(
          `There are ${items.length} items in the cache! Gonna send them to apollo`
        );
        return items;
      }
      return false; // fallback to network if these IF statements don't workout
      // 1st thing it does it asks the read function for those items
      // We can either do one of two things
      //  1. Return the items because they are already in the cache
      //  2. Return false (asking for a network request because Apollo detects there are no items in the cache)
    },
    // MERGE FUNCTION
    // When the request comes back from the database with the items...
    // It says "Hey! I know you told me we didn't have any items so I went to the network to get them myself and here they are"
    // Then we run a merge function
    // This runs when the Apollo client comes back from the network with our products
    // Describes how we want to put them in our cache
    merge(existing, incoming, { args }) {
      // existing cache, incoming new items, args of the query
      console.log(`Merging items from the network ${incoming.length}`);
      console.log(incoming);

      const { skip, first } = args;
      // If there are existing items in the cache already we make a copy with the .slice(0), otherwise return an empty array
      const merged = existing ? existing.slice(0) : [];

      // Can't we just push our incoming new items in the cache?
      //  merged.push(incoming);
      //  Problem: if someone goes directly to page 4 for example, someone sends the link to someone to check these things out
      //    But the previous items have not been fetched yet
      //  Solution: we need to place blank spots _ wherever these items needs to be and slot in the 2 merged items we have
      for (let i = skip; i < skip + incoming.length; ++i) {
        merged[i] = incoming[i - skip];
      }
      console.log(merged);
      // Finally we returned the merged items from the cache.
      // When we return from a merge Apollo will go back to the read function and try it again
      return merged;
    },
  };
}
