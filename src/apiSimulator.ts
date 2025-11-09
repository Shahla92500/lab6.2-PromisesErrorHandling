import { NetworkError, DataError } from "./errors";

export type Product = { id: number; name: string; price: number };
export type SalesReport = { totalSales: number; unitsSold: number; averagePrice: number };

const mockProducts : Product[] = [
     { id: 1, name: "Laptop", price: 1200 },
     { id: 2, name: "Headphones", price: 200 },
     { id: 3, name: "Mouse", price: 50   }
]      
const mockReviews : string[] = ["Great product", "Works well", "Value for money", "regret to buy it"]

const mockSaleReport : SalesReport = {totalSales: 145000,  unitsSold: 1250, averagePrice: 116.0,}

const sometimesFail = (n:number) => Math.random() < n; 
// 1) Fetch product catalog (resolves in ~1s, 80% success)
export async function fetchProductCatalog(): Promise<Product[]>  {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (sometimesFail(0.2)) {
                reject(new NetworkError("Failed to fetch product catalog=> Network issue"));
                return;
            }
           const valid = mockProducts.every(
             (p) => typeof p.id === "number" && typeof p.name === "string" && typeof p.price === "number"
           );
           if (!valid) {
              return reject(new DataError("Product catalog contains invalid data"));
            }
            resolve(mockProducts);
        }, 1000);
    });
};
// 2) Fetch reviews for a product (resolves in ~1.5s, 75% success)
export function fetchProductReviews(productId: number) : Promise<string[]>  {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
          if (sometimesFail(0.25) ) {
            reject(new DataError(`Failed to fetch reviews for product ID ${productId}`));
            return  
          }
        resolve(mockReviews);
      }, 1500);
    });
};

// 3) Fetch a sales report (resolves in ~1s, 80% success)
export function fetchSalesReport(): Promise<SalesReport> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (sometimesFail(0.2)) {
          reject(new NetworkError("Failed to fetch sales report"));
         return;
      }
      if (!( typeof mockSaleReport.totalSales === "number" 
        && typeof mockSaleReport.unitsSold === "number" 
        && typeof mockSaleReport.averagePrice === "number")){
  
           return reject(new DataError("Sales report contains invalid data"));
      }
      resolve(mockSaleReport);
    }, 1000);
  });
}