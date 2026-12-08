import axios from "axios";
import { useState } from "react";

const CreateProduct = () => {


  const [data, setData] = useState({
    id: "",
    title: "",
    price: "",
    description: "",
    category: "",
    image: ""
  });


  const handleChange = (e) => {
    const { name, value } = e.target;
    setData((prevData) => ({
      ...prevData,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    axios.post("https://fakestoreapi.com/products", data)
      .then((response) => {
        console.log("Product created:", response.data);
        alert("Product created successfully!");
        setData({
          id: "",
          title: "",
          price: "",
          description: "",
          category: "",
          image: ""
        });
      })
      .catch((error) => {
        console.error("Error creating product:", error);
      });

    
  }

  return <div>
    <h2>Contact Us</h2>
    <p>Feel free to reach out to us with any questions or feedback!</p>

    <form>
      <div>
        <label htmlFor="title">Title:</label>
        <input type="text" id="title" value={data.title} name="title" onChange={handleChange} required />
      </div>
      <div>
        <label htmlFor="price">Price:</label>
        <input type="number" id="price" value={data.price} name="price" onChange={handleChange} required />
      </div>
      <div>
        <label htmlFor="description">Description:</label>
        <textarea id="description" name="description" value={data.description} onChange={handleChange} required></textarea>
      </div>
      <div>
        <label htmlFor="category">Category:</label>
        <input type="text" id="category" value={data.category} name="category" onChange={handleChange} required />
      </div>
      <div>
        <label htmlFor="image">Image URL:</label>
        <input type="url" id="image" value={data.image} name="image" onChange={handleChange} required />
      </div>
      {/* <button type="submit">Submit</button> */}
      <button type="button" onClick={handleSubmit}>Submit</button>
    </form>
  </div>;
};

export default CreateProduct;
