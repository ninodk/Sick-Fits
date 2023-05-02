import UpdateProduct from '../components/UpdateProduct';

export default function UpdatePage({ query }) {
  // We get the query from the url
  console.log(query);
  return (
    <div>
      <UpdateProduct id={query.id} />
    </div>
  );
}
