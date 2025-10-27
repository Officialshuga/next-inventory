"use server"
const {default: InventoryItem} = require("@/models/InventoryItem")
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import connect from "./connectDB"



//add item
export const addItem = async (FormData)=>{
    //convert the form data to object
    const data = Object.fromEntries(FormData);
    console.log(data)
    try {
        //connect to db
        await connect();
        //DB operations
        const newItem = new InventoryItem(data)
        await newItem.save();
        console.log("item", newItem)
    } catch (error) {
        //throw error
        throw new Error ("Failed to add inventory item", error);
    }
    revalidatePath("/")
    redirect("/")
};
//POST
//GET ALL
export const getAllItems = async()=>{
    await connect();
    return await InventoryItem.find({})
}
//GET SINGLE
export const getsItemById = async(id)=>{
    await connect();
    return await InventoryItem.findById(id)
}
//DELETE
// export const deleteItem = async(FormData)=>{
//      //convert the form data to object
//     const {id} = Object.fromEntries(FormData);
//     try {
//         await connect();
//         return await InventoryItem.findByIdAndDelete(id);
//     } catch (error) {
//         throw new ("failed to delate inventory item", error)();
//     }
//     revalidatePath("/");
// }
export const deleteItem = async (id) => {
  try {
    await connect();
    await InventoryItem.findByIdAndDelete(id);
  } catch (error) {
    throw new Error("Failed to delete item: " + error.message);
  }
  revalidatePath("/");
  redirect("/");
};

//UPDATE
// export const updateItem = async (FormData)=>{
//     const data = Object.fromEntries(FormData);
//     try {
//         await connect();
//         await InventoryItem.findByIdAndUpdate(data.id, data, {new: true});
//     } catch (error) {
//         throw new Error("Failed to update inventory item" + error.message);
//     }
//     revalidatePath("/")
//     redirect("/")
// };
export const updateItem = async (FormData) => {
    const data = Object.fromEntries(FormData);
    console.log("📦 Data received:", data); // See what we're getting
    
    try {
        await connect();
        console.log("✅ Connected to DB");
        
        const updated = await InventoryItem.findByIdAndUpdate(
            data.id, 
            data, 
            {new: true}
        );
        
        console.log("📝 Updated item:", updated); // See if update worked
        
        if (!updated) {
            throw new Error("Item not found");
        }
        
    } catch (error) {
        console.log("❌ Error details:", error);
        throw new Error("Failed to update inventory item: " + error.message);
    }
    
    revalidatePath("/");
    redirect("/");
};