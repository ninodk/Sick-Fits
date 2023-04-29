import gql from 'graphql-tag';
import { useMutation } from '@apollo/client';
import Router from 'next/router';
import useForm from '../lib/useForm';
import Form from './styles/Form';
import DisplayError from './ErrorMessage';
import { ALL_PRODUCTS_QUERY } from './Products';
// Remark: this is GraphQL syntax, not Javascript!
const CREATE_PRODUCT_MUTATION = gql`
  mutation CREATE_PRODUCT_MUTATION(
    # which vars are getting passed in? and what types are they
    $name: String!
    $description: String!
    $price: Int!
    $image: Upload
  ) {
    createProduct(
      data: {
        name: $name
        description: $description
        price: $price
        status: "AVAILABLE"
        photo: { create: { image: $image, altText: $name } }
      }
    ) {
      id
      price
      description
      name
    }
  }
`;
export default function CreateProduct() {
  // state is reactive so when it changes it'll be updated wherever it's been used
  // curly brackets because we are returning an object from the useForm hook and destructuring the inputs and handleChange values
  const { inputs, handleChange, resetForm, clearForm } = useForm({
    // some default test values
    image: '',
    name: 'nice shoes',
    price: 343434,
    description: 'Good shoes',
  });
  const [createProduct, { loading, error, data }] = useMutation(
    CREATE_PRODUCT_MUTATION,
    {
      variables: inputs,
      refetchQueries: [{ query: ALL_PRODUCTS_QUERY }], // We use {} because every query will be an object
    }
  );
  // console.log(createProduct);
  return (
    <Form
      onSubmit={async (e) => {
        e.preventDefault(); // This stops the submitting being put on the server side and putting everything in the URL
        // console.log(inputs);

        // Submit the inputfields to the backend:
        // res is equal to the data that we get from the useMutation
        //    option 1
        const res = await createProduct();
        //    option 2
        // await createProduct();
        // console.log(res);

        clearForm();

        // Go to that product's page
        Router.push({
          pathname: `/product/${res.data.createProduct.id}`, // OR pathname: `/product/${data.createProduct.id}`,
        });
      }}
    >
      <DisplayError error={error} />
      <fieldset disabled={loading} aria-busy={loading}>
        <label htmlFor="image">
          Image
          <input
            required
            type="file"
            id="image"
            name="image"
            onChange={handleChange}
          />
        </label>
        <label htmlFor="name">
          Name
          <input
            type="text"
            id="name"
            name="name"
            placeholder="Name"
            value={inputs.name}
            onChange={handleChange}
          />
        </label>
        <label htmlFor="price">
          Price
          <input
            type="number"
            id="price"
            name="price"
            placeholder="Price"
            value={inputs.price}
            onChange={handleChange}
          />
        </label>
        <label htmlFor="description">
          Description
          <textarea
            id="description"
            name="description"
            placeholder="Description"
            value={inputs.description}
            onChange={handleChange}
          />
        </label>
        <button type="submit">+ Add Product</button>
        {/* <button type="button" onClick={resetForm}>
        Reset
      </button>
      <button type="button" onClick={clearForm}>
        Clear
      </button> */}
      </fieldset>
    </Form>
  );
}
