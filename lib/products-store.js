import { promises as fs } from "fs";
import path from "path";

const dataFilePath = path.join(process.cwd(), "data", "products.json");

async function ensureDataFile() {
  const directory = path.dirname(dataFilePath);
  await fs.mkdir(directory, { recursive: true });

  try {
    await fs.access(dataFilePath);
  } catch {
    const initialData = {
      products: [
        {
          id: 1,
          name: "Laptop",
          category: "Electronics",
          price: 25000,
        },
        {
          id: 2,
          name: "Notebook",
          category: "Stationery",
          price: 50,
        },
      ],
    };

    await fs.writeFile(dataFilePath, JSON.stringify(initialData, null, 2));
  }
}

async function readData() {
  await ensureDataFile();
  const fileContent = await fs.readFile(dataFilePath, "utf-8");
  return JSON.parse(fileContent);
}

async function writeData(data) {
  await fs.writeFile(dataFilePath, JSON.stringify(data, null, 2));
}

export async function getAllProducts() {
  const data = await readData();
  return data.products;
}

export async function getProductById(id) {
  const products = await getAllProducts();
  return products.find((product) => product.id === Number(id));
}

export async function createProduct(product) {
  const data = await readData();
  const nextId = data.products.length
    ? Math.max(...data.products.map((item) => item.id)) + 1
    : 1;

  const newProduct = {
    id: nextId,
    ...product,
  };

  data.products.push(newProduct);
  await writeData(data);
  return newProduct;
}

export async function updateProduct(id, updatedFields) {
  const data = await readData();
  const productIndex = data.products.findIndex((product) => product.id === Number(id));

  if (productIndex === -1) {
    return null;
  }

  data.products[productIndex] = {
    ...data.products[productIndex],
    ...updatedFields,
    id: data.products[productIndex].id,
  };

  await writeData(data);
  return data.products[productIndex];
}

export async function deleteProduct(id) {
  const data = await readData();
  const productIndex = data.products.findIndex((product) => product.id === Number(id));

  if (productIndex === -1) {
    return null;
  }

  const deletedProduct = data.products[productIndex];
  data.products.splice(productIndex, 1);
  await writeData(data);
  return deletedProduct;
}

