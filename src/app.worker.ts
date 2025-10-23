/// <reference lib="webworker" />

interface responseStructure {
  noOfSections: number,
  noOfProducts: number,
  noOfSubProducts: number
}

addEventListener('message', ({ data }) => {
  let noOfSections: number;
  let noOfProducts: number;
  let noOfSubProducts: number;
  let sectPush: any = [];
  let prodPush: any = [];
  let subProdPush: any = [];
  const response: responseStructure = {
    noOfSections: 0,
    noOfProducts: 0,
    noOfSubProducts: 0

  };
  data.forEach((section: any) => {
    section.Products.forEach((product: any) => {
      product.Subproducts.forEach((subProduct: any) => {
        subProdPush.push(subProduct)
      });
      prodPush.push(product);
    });
    sectPush.push(section);
  });

  noOfSections = sectPush.length;
  noOfProducts = prodPush.length;
  noOfSubProducts = subProdPush.length;

  response.noOfSections = noOfSections;
  response.noOfProducts = noOfProducts;
  response.noOfSubProducts = noOfSubProducts;

  postMessage(response);
});
