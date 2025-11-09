import { fetchProductCatalog , fetchProductReviews,fetchSalesReport } from "./apiSimulator";

export function handleApiCallsAndDisplay() {
  // 1) Get products
  fetchProductCatalog()
    .then((products) => {
      console.log("Products:", products);

      // 2) For each product, get reviews (in parallel using Promise)
      return Promise.all(
        products.map((p) =>
          fetchProductReviews(p.id)
            .then((reviews) => ({product: p, reviews }))
            .catch((err) => {
              // If reviews fail for one product, should continue for others
              console.warn(`Reviews failed for product #${p.id}:`, err);
              return { product: p, reviews: [] as string[] };
            })
        )
      );
    })
    .catch((err) => {
      // Error from fetchProductCatalog()
        console.error("Catalog error:", err);
      // Continue with an empty list so later steps still run:
        return [] as { product: any; reviews: string[] }[];
    })
    .then((productSalesRep) => {
      // Display reviews
        productSalesRep.forEach(({product,reviews})=>{
          console.log(
            `Reviews for ${product.name} (#${product.id}) : `,
            reviews.length ? reviews : "(no reviews)"
          );
        });
      // 3) Get sales report after products & reviews
      return fetchSalesReport();
    })
    .then((report) => {
      console.log("Sales Report:", report);
    })
    .catch((err) => {
      // Any error that wasn't handled above lands here
      console.error("Workflow error:", err);
    })
    .finally(() => {
      console.log("Finished attempting all API calls.");
    });
}
export default handleApiCallsAndDisplay;