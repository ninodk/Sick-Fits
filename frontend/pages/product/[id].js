import SingleProduct from '../../components/SingleProduct';

export default function SingleProductPage({ query }) {
  // (props) but we destructurise our props and define our query
  return <SingleProduct id={query.id} />;
}
