import express from "express";
import { createProduct } from "../controllers/productController.js";
import {
  getAllProduct,
  getProductById,
  deleteProductById,
  updateProductById,
} from "../controllers/productController.js";
import { isAdmin } from "../middleware/isAdmin.js";
import { isLoggedIn } from "../middleware/isLoggedIn.js";
import { uploads } from "../multer/cloudinary.js";
import axios from "axios";
import { gemini } from "../utils/gemini.js";

const router = express.Router();

router.post(
  "/createProduct",
  isLoggedIn,
  isAdmin,
  uploads.single("Images"),
  createProduct
);

router.get("/getAllProduct", getAllProduct);

router.get("/getProductById/:id", getProductById);

router.delete("/deleteProductById/:id", isLoggedIn, isAdmin, deleteProductById);

router.put("/updateProductById/:id", isLoggedIn, isAdmin, updateProductById);

router.post("/gemini", async (req, res) => {

    const product = {
        productName : "Macbook air 3",
        brand : "Apple",
        category : "laptop"
    }
    
    const result = await gemini(product)
    console.log(result);
  //hello
  res.send(result)


});

// curl "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent" \
//   -H "x-goog-api-key: $GEMINI_API_KEY" \
//   -H 'Content-Type: application/json' \
//   -X POST \
//   -d '{
//     "contents": [
//       {
//         "parts": [
//           {
//             "text": "Explain how AI works in a few words"
//           }
//         ]
//       }
//     ]
//   }'

export default router;




