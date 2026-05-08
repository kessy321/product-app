import product from "../product";

function ProductImage() {
    return (
        <img
            src={product.image}
            alt="product"
            style={{ width: "150px", borderRadius: "10px" }}
        />
    );
}

export default ProductImage;