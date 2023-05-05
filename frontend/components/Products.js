import { useQuery } from '@apollo/client';
import gql from 'graphql-tag';
import styled from 'styled-components';
import Product from './Product';
import { perPage } from '../config';

export const ALL_PRODUCTS_QUERY = gql`
  # Skip value will be calculated based on what page we are on and indicates how many there should be skipped
  # for example: 10 products (1 2 3 4 5 6 7 8 9 10) and we want 2 per page
  #   if we are on page 2, we need to skip 2 products
  # First value tells us how many per page we want
  # for example: give me the first 2
  # we don't give it a default value because it gets imported
  query ALL_PRODUCTS_QUERY($skip: Int = 0, $first: Int) {
    allProducts(first: $first, skip: $skip) {
      id
      name
      price
      description
      photo {
        id
        image {
          publicUrlTransformed
        }
      }
    }
  }
`;
const ProductsListStyles = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-gap: 60px;
`;
export default function Products({ page }) {
  const { data, error, loading } = useQuery(ALL_PRODUCTS_QUERY, {
    variables: {
      skip: page * perPage - perPage, // We subtract perPage because we want the lower end and not the higher end of it
      first: perPage,
    },
  }); // Goes from Loading State, to maybe an Error State or retrieve the correct data
  console.log(data, error, loading);

  if (loading) return <p>Loading....</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <div>
      <ProductsListStyles>
        {data.allProducts.map((product) => (
          <Product key={product.id} product={product} />
        ))}
      </ProductsListStyles>
    </div>
  );
}
